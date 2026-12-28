// Pedido de demonstração de nostos.pt/rest: grava pela RPC public_create_lead
// (validações e limite anti-abuso continuam lá, 0009_leads.sql) e avisa por email.
// Existe porque a base não fala com o Resend: pg_net não está instalado neste
// projeto, de propósito (ver send-invite-email). Pública por desenho (verify_jwt = false).
import { createClient } from 'jsr:@supabase/supabase-js@2';

const ORIGENS = new Set(['https://nostos.pt', 'https://www.nostos.pt', 'https://rest.nostos.pt']);
const PREVIA = /^https:\/\/nostos-[a-z0-9-]+-omnai1\.vercel\.app$/;

const cap = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]!));

Deno.serve(async (req: Request) => {
  const origem = req.headers.get('origin');
  const headers = {
    'Access-Control-Allow-Origin': origem && (ORIGENS.has(origem) || PREVIA.test(origem)) ? origem : 'https://nostos.pt',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Vary': 'Origin',
    'Content-Type': 'application/json',
  };
  const responde = (corpo: unknown, status: number) => new Response(JSON.stringify(corpo), { status, headers });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  if (req.method !== 'POST') return responde({ ok: false, erro: 'metodo' }, 405);

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return responde({ ok: false, erro: 'json' }, 400);
  }
  const nome = cap(b.nome, 120), restaurante = cap(b.restaurante, 160), telefone = cap(b.telefone, 30);
  const email = cap(b.email, 254), mensagem = cap(b.mensagem, 1000);

  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { error } = await supabase.rpc('public_create_lead', {
    p_name: nome, p_restaurant_name: restaurante, p_phone: telefone, p_email: email, p_message: mensagem,
  });
  // Erros de validação e de limite voltam ao formulário com o código da RPC.
  if (error) {
    console.error('lead_falhou', error.message);
    const codigo = /(nome_invalido|restaurante_invalido|contacto_em_falta|email_invalido|telefone_invalido|limite_pedidos)/.exec(error.message)?.[1];
    return responde({ ok: false, erro: codigo ?? 'gravacao' }, codigo ? 422 : 500);
  }

  let avisado = false;
  const chave = Deno.env.get('RESEND_API_KEY');
  if (chave) {
    try {
      const linhas = [['Nome', nome], ['Restaurante', restaurante], ['Telefone', telefone], ['Email', email], ['Mensagem', mensagem]].filter(([, v]) => v);
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${chave}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: 'Pedidos do site <pedidos@nostos.pt>',
          to: ['david.sardinha@omnai.pt'],
          ...(email ? { reply_to: email } : {}),
          subject: `Pedido de demonstração Nostos Rest: ${restaurante}`.replace(/[\r\n]+/g, ' '),
          html: `<table style="font-family:sans-serif;font-size:15px;line-height:1.5">${linhas.map(([k, v]) => `<tr><td style="padding:3px 16px 3px 0;color:#555;vertical-align:top">${k}</td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`,
        }),
      });
      avisado = r.ok;
      if (!r.ok) console.error('aviso_falhou', r.status, await r.text());
    } catch (err) {
      console.error('aviso_erro', String(err));
    }
  } else console.error('aviso_sem_chave');
  return responde({ ok: true, avisado }, 201);
});
