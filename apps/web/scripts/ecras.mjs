// Ensaio dos ecrãs do backoffice com a barra comum (sprint 09): os cinco perfis, a 360 e a 1280 px.
// Não usa rede nem base: serve a aplicação compilada e responde pelo Supabase com dados inventados.
// Uso: pnpm --filter @stoa/web ecras   (CAPTURAS=pasta guarda imagens)
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const BASE = "http://base.local", APP = "http://127.0.0.1:4179", CAPTURAS = process.env.CAPTURAS;
if (CAPTURAS) mkdirSync(CAPTURAS, { recursive: true });
const env = { ...process.env, VITE_SUPABASE_URL: BASE, VITE_SUPABASE_ANON_KEY: "chave-inventada" };
const c = spawnSync("npx", ["vite", "build", "--outDir", "/tmp/rest-ensaio", "--emptyOutDir"], { env, encoding: "utf8" });
if (c.status !== 0) { console.error(c.stderr || c.stdout); process.exit(1); }
const servidor = spawn("npx", ["vite", "preview", "--outDir", "/tmp/rest-ensaio", "--host", "127.0.0.1", "--port", "4179", "--strictPort"], { env, detached: true, stdio: "ignore" });

let falhas = 0;
const ok = (certo, nome) => { console.log(`${certo ? "ok    " : "FALHA "} ${nome}`); if (!certo) falhas++; };

// ---- Dados inventados
const hoje = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Lisbon" }).format(new Date());
const R = "10000000-0000-4000-8000-000000000001", T1 = "20000000-0000-4000-8000-000000000001", T2 = "20000000-0000-4000-8000-000000000002";
const n = (p, i) => `${p}0000000-0000-4000-8000-${String(i).padStart(12, "0")}`;
const NOMES = ["Ana Inventada", "Bruno Exemplo", "Carla Fictícia", "Duarte Ensaio", "Eva Suposta", "Filipe Modelo"];
const DADOS = {
  restaurants: [{ id: R, name: "Tasca do Ensaio e Companhia", slug: "tasca-do-ensaio", timezone: "Europe/Lisbon", target_margin_pct: 65, takeaway_enabled: true, tone: "proximo", theme: "costeiro", logo_url: null, haccp_photo_quota_mb: 500, haccp_retention_months: 24, haccp_retention_note: "", vertical: "restaurante", status: "active", owner_id: n(9, 1), created_at: "2026-01-01T00:00:00Z", default_duration_min: 90, email: null, phone: null }],
  turns: [[T1, "Almoço", "12:00:00", "almoco"], [T2, "Jantar", "19:30:00", "jantar"]].map(([id, label, start_time, service]) => ({ id, label, start_time, service, active: true, restaurant_id: R, weekdays: [1, 2, 3, 4, 5, 6, 7], created_at: "2026-01-01T00:00:00Z" })),
  tables: [1, 2, 3, 4].map((i) => ({ id: n(3, i), label: `Mesa ${i}`, seats: 4, sort_order: i, active: true, combinable: false, restaurant_id: R, created_at: "2026-01-01T00:00:00Z" })),
  customers: NOMES.map((name, i) => ({ id: n(4, i), name, phone: `91000000${i}`, email: null, notes: i === 0 ? "Mesa junto à janela" : null, restaurant_id: R, created_at: "2026-01-01T00:00:00Z" })),
  reservations: NOMES.slice(0, 4).map((customer_name, i) => ({ id: n(5, i), customer_id: n(4, i), customer_name, customer_phone: `91000000${i}`, party_size: 2 + i, service_date: hoje, reserved_at: `${hoje}T12:3${i}:00Z`, status: i === 3 ? "pendente" : "confirmada", table_id: i < 2 ? n(3, i + 1) : null, turn_id: T1, notes: null, lang: "pt", restaurant_id: R, created_at: "2026-01-01T00:00:00Z", turns: { label: "Almoço", start_time: "12:00:00" }, tables: null, customers: { email: null } })),
  menu_categories: [{ id: n(6, 1), label: "Pratos", sort_order: 1, active: true, restaurant_id: R, created_at: "2026-01-01T00:00:00Z", updated_at: "2026-01-01T00:00:00Z" }],
  menu_items: ["Açorda de camarão", "Bacalhau à Brás", "Arroz de pato"].map((name, i) => ({ id: n(7, i), name, category_id: n(6, 1), price_cents: 1450 + 100 * i, price_type: "fixed", kind: "prato", active: true, available: true, allergens: [], allergens_confirmed: true, by_order: false, description: null, sort_order: i, service_date: null, source: "manual", needs_review: false, restaurant_id: R, created_at: "2026-01-01T00:00:00Z", updated_at: "2026-01-01T00:00:00Z" })),
  ingredients: ["Azeite", "Camarão", "Arroz"].map((name, i) => ({ id: n(8, i), name, unit: "kg", stock_qty: 4 - i * 2, low_stock_threshold: 1, cost_per_unit_cents: 900, active: true, category: null, depletion_mode: "sheet", family_id: null, storage_mode: "ambiente", unit_weight_g: null, shelf_life_override_days: null, restaurant_id: R, created_at: "2026-01-01T00:00:00Z", updated_at: "2026-01-01T00:00:00Z" })),
};
const pedidos = [];
let emBaixo = "";
function responder(rota, perfil) {
  const pedido = rota.request(), url = new URL(pedido.url()), cab = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*", "access-control-expose-headers": "*" };
  if (pedido.method() === "OPTIONS") return rota.fulfill({ status: 200, headers: cab });
  const json = (corpo, status = 200) => rota.fulfill({ status, headers: { ...cab, "content-type": "application/json", "content-range": Array.isArray(corpo) ? `0-${Math.max(corpo.length - 1, 0)}/${corpo.length}` : "*/0" }, body: JSON.stringify(corpo) });
  const m = /^\/rest\/v1\/(rpc\/)?([a-z_]+)$/.exec(url.pathname);
  if (!m) return json({});
  if (pedido.method() !== "GET" && pedido.method() !== "HEAD" && !m[1]) pedidos.push(`${pedido.method()} ${m[2]}`);
  if (m[1]) return json(m[2] === "member_role" ? perfil : m[2] === "haccp_service_date" ? hoje : m[2] === "haccp_burst_check" ? null : []);
  if (emBaixo === m[2]) return json({ message: "em baixo" }, 500);
  let l = DADOS[m[2]] ?? [];
  const ou = url.searchParams.get("or"), palavra = /ilike\.%([^%]*)%/.exec(ou ?? "")?.[1]?.toLowerCase();
  if (palavra) l = l.filter((x) => `${x.name ?? x.customer_name} ${x.phone ?? x.customer_phone}`.toLowerCase().includes(palavra));
  return json((pedido.headers().accept ?? "").includes("vnd.pgrst.object") ? (l[0] ?? null) : l);
}

const nav = await chromium.launch();
async function entrar(perfil, largura = 360) {
  const ctx = await nav.newContext({ viewport: { width: largura, height: 800 }, locale: "pt-PT", timezoneId: "Europe/Lisbon" });
  await ctx.addInitScript(([email]) => {
    const u = { id: "90000000-0000-4000-8000-000000000001", email, aud: "authenticated", role: "authenticated", app_metadata: {}, user_metadata: {}, created_at: "2026-01-01T00:00:00Z" };
    if (!sessionStorage.getItem("ja")) localStorage.setItem("sb-base-auth-token", JSON.stringify({ access_token: "a.b.c", refresh_token: "r", token_type: "bearer", expires_in: 360000, expires_at: Math.floor(Date.now() / 1000) + 360000, user: u }));
    sessionStorage.setItem("ja", "1");
  }, [`${perfil}@example.com`]);
  await ctx.route(`${BASE}/**`, (r) => responder(r, perfil));
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  const p = await ctx.newPage();
  p.setDefaultTimeout(12000);
  p.on("pageerror", (e) => ok(false, `${perfil}: ${e.message.slice(0, 160)}`));
  return p;
}
const em = (p) => new URL(p.url()).pathname + new URL(p.url()).search;
const cabe = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
const foto = (p, nome) => CAPTURAS && p.screenshot({ path: `${CAPTURAS}/${nome}.png` });
const abrir = async (p, rota) => { await p.goto(APP + rota); await p.locator("main h1").first().waitFor(); await p.waitForTimeout(250); };
const visiveis = (p, sel) => p.evaluate((s) => [...document.querySelectorAll(s)].filter((x) => x.checkVisibility()).map((x) => x.textContent.trim()), sel);

const MENUS = {
  owner: ["Hoje", "Reservas", "Balcão", "Clientes", "Ementa", "Despensa", "HACCP", "Resultados"],
  gestor: ["Hoje", "Reservas", "Balcão", "Clientes", "Ementa", "Despensa", "HACCP", "Resultados"],
  balcao: ["Balcão", "Clientes", "HACCP"], cozinha: ["Ementa", "Despensa", "HACCP"], consultor: ["HACCP"],
};
const ECRAS = {
  owner: ["/inicio", "/disponibilidade", "/balcao", "/clientes", "/ementa", "/despensa", "/entradas", "/inventario", "/haccp", "/haccp/recepcao", "/haccp/nc", "/haccp/pontos", "/haccp/fornecedores", "/haccp/dossie", "/margens", "/estatisticas", "/fecho-dia", "/definicoes", "/definicoes?sec=servico", "/definicoes?sec=equipa", "/conta", "/ajuda", "/pesquisa?q=ana"],
  gestor: ["/inicio", "/definicoes"], balcao: ["/balcao", "/clientes", "/haccp"], cozinha: ["/ementa", "/despensa", "/haccp"], consultor: ["/haccp", "/haccp/nc"],
};
const VEDADOS = { balcao: ["/inicio", "/margens", "/definicoes", "/disponibilidade"], cozinha: ["/margens", "/balcao", "/clientes"], consultor: ["/despensa", "/haccp/recepcao", "/pesquisa?q=ana"] };

try {
  for (let i = 0; ; i++) { if (await fetch(APP).then((r) => r.ok, () => false)) break; if (i > 60) throw new Error("a aplicação não arrancou"); await new Promise((r) => setTimeout(r, 250)); }

  for (const perfil of Object.keys(MENUS)) for (const largura of [360, 1280]) {
    const p = await entrar(perfil, largura);
    let medida = "";
    for (const rota of ECRAS[perfil]) {
      await abrir(p, rota);
      const nome = `${perfil}${rota.replace(/[/?=]/g, "-")}-${largura}`;
      ok(await cabe(p), `${nome}: cabe na largura`);
      const barra = await p.evaluate(() => JSON.stringify([...document.querySelectorAll(".nb-topo, .nb-linha > *, .nb-menus")].filter((x) => x.checkVisibility() && !x.matches("dialog, .nb-criar")).map((x) => { const r = x.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; })));
      medida ||= barra;
      ok(barra === medida, `${nome}: a barra não muda de sítio`);
      const baixos = await p.evaluate(() => [...document.querySelectorAll(".nb-topo a, .nb-topo summary, .nb-topo input, .nb-menus-dentro > a, .nb-mais > summary, .separadores a")].filter((x) => x.checkVisibility() && x.getBoundingClientRect().height < (innerWidth < 760 || !x.closest(".nb-menus") ? 44 : 40)).map((x) => x.textContent || x.className));
      ok(baixos.length === 0, `${nome}: tudo o que se toca tem altura${baixos.length ? `: ${baixos}` : ""}`);
      await foto(p, nome);
    }
    if (largura === 1280) ok((await visiveis(p, ".nb-menus-dentro > a")).join() === MENUS[perfil].join(), `${perfil}: os menus certos, por ordem`);
    else {
      const m = MENUS[perfil], em4 = m.slice(0, 4), resto = m.slice(4);
      ok((await visiveis(p, ".nb-menus-dentro > a")).join() === em4.join(), `${perfil}: em baixo, os primeiros quatro`);
      if (resto.length) { await p.click(".nb-mais > summary"); ok((await visiveis(p, ".nb-mais .nb-lista a")).join() === resto.join(), `${perfil}: o resto em Mais`); await foto(p, `${perfil}-mais`); await p.keyboard.press("Escape"); ok(!(await p.locator(".nb-mais").getAttribute("open").then((x) => x !== null)), `${perfil}: Escape fecha Mais`); }
      for (const v of VEDADOS[perfil] ?? []) { await p.goto(APP + v); await p.locator("main h1").first().waitFor(); ok(em(p).split("?")[0] !== v.split("?")[0], `${perfil}: não abre ${v}`); }
    }
    ok((await p.locator(".nb-criar").count() > 0) === ["owner", "gestor", "balcao"].includes(perfil), `${perfil}: Nova reserva só para quem as cria`);
    ok((await p.locator(".nb-topo form[role=search]").count() > 0) === (perfil !== "consultor"), `${perfil}: pesquisa só para quem tem o que pesquisar`);
    await p.click(".nb-pessoa > summary");
    ok((await visiveis(p, ".nb-pessoa li")).join() === ["A minha conta", ...(["owner", "gestor"].includes(perfil) ? ["Definições"] : []), "Sair"].join(), `${perfil}: o menu da pessoa`);
    if (largura === 1280) await foto(p, `${perfil}-pessoa`);
    await p.context().close();
  }

  // Percursos do dono, no telemóvel
  const p = await entrar("owner");
  await abrir(p, "/entradas");
  ok((await p.locator(".nb-mais > summary.nb-ativo").count()) === 1 && (await p.locator('.separadores a[aria-current="page"]').innerText()) === "Entradas", "Entradas acende a Despensa e o seu separador");
  await p.click(".separadores >> text=Inventário"); await p.waitForURL("**/inventario"); ok(true, "os separadores mudam de ecrã");
  await p.click(".nb-criar"); await p.locator("[role=dialog] >> text=Nova reserva").first().waitFor(); ok(em(p) === "/disponibilidade", "Nova reserva abre o formulário e limpa o endereço"); await foto(p, "nova-reserva");
  await p.reload(); await p.locator("main h1").waitFor(); await p.waitForTimeout(300); ok((await p.locator("[role=dialog]:visible").count()) === 0, "recarregar não o volta a abrir");
  ok(await p.locator(".nb-criar").isHidden(), "no ecrã das reservas o botão flutuante sai da frente");
  await p.click(".nb-lupa"); await p.fill("main input[type=search]", "  ANA "); await p.keyboard.press("Enter"); await p.waitForURL("**/pesquisa?q=ANA");
  await p.locator(".barra-resultados a").first().waitFor(); const t = await p.locator("main").innerText(); ok(/Clientes/.test(t) && /Próximas reservas/.test(t) && !/Bruno/.test(t), "a pesquisa junta clientes e reservas"); await foto(p, "pesquisa");
  await p.click(".barra-resultados a >> nth=0"); await p.locator("[role=dialog] >> text=Notas do cliente").first().waitFor(); ok(em(p).startsWith("/clientes"), "um cliente abre a ficha dele");
  await abrir(p, "/pesquisa?q=acorda"); await p.click(".barra-resultados a"); await p.locator("[role=dialog]").first().waitFor(); ok(em(p).startsWith("/ementa"), "um prato encontra-se sem acentos e abre a ficha técnica");
  await abrir(p, "/pesquisa?q=ana"); await p.locator("h2:has-text('Próximas reservas') + ul a").click(); await p.waitForURL("**/disponibilidade?data=**"); ok(true, "uma reserva abre o dia e o turno dela");
  await abrir(p, "/pesquisa?q=zzz"); ok((await p.locator("main").innerText()).includes("Nada encontrado"), "sem resultados, di-lo");
  emBaixo = "customers"; await p.goto(`${APP}/pesquisa?q=eva`); await p.locator("[role=alert]").waitFor({ timeout: 20000 }); const f = await p.locator("main").innerText(); ok(f.includes("Podem faltar resultados") && !f.includes("Nada encontrado"), "se uma lista falha, não finge que está vazia"); emBaixo = "";
  await abrir(p, "/ementa"); ok(await p.locator('main button[aria-label="Remover prato"], main button[title="Remover prato"]').first().evaluate((b) => b.getBoundingClientRect().right <= innerWidth), "na Ementa, os botões de cada prato estão à vista");
  await abrir(p, "/balcao"); await p.click(".nb-ajuda-botao"); await p.locator("dialog[open] >> text=Ajuda: Balcão").waitFor(); await foto(p, "ajuda");
  for (let i = 0; i < 4; i++) await p.keyboard.press("Tab"); ok(await p.evaluate(() => !!document.activeElement.closest("dialog")), "o foco não sai do painel de ajuda");
  await p.keyboard.press("Escape"); ok(await p.evaluate(() => document.activeElement.classList.contains("nb-ajuda-botao")), "Escape fecha a ajuda e devolve o foco");
  await p.goto(`${APP}/balcao?nova=1`); await p.locator("[role=dialog] >> text=Nova reserva").first().waitFor(); ok(em(p) === "/balcao", "no balcão, abre o formulário do balcão");
  ok(pedidos.length === 0, `nada foi escrito na base${pedidos.length ? `: ${[...new Set(pedidos)]}` : ""}`);
  await abrir(p, "/conta"); await p.click(".nb-pessoa > summary"); await p.click(".nb-pessoa >> text=Sair"); await p.waitForURL("**/login"); ok(true, "Sair volta à entrada");
} catch (e) { ok(false, e.message.split("\n").slice(0, 3).join(" ")); }
await nav.close();
try { process.kill(-servidor.pid); } catch { /* já parou */ }
console.log(falhas ? `${falhas} falhas.` : "Tudo certo nos ecrãs.");
process.exit(falhas ? 1 : 0);
