// A ponte no Rest (sprint 07): do registo como está para o que ele quer dizer hoje. Puro, sem I/O; só afirma o que
// os dados provam. Ordem: quem espera resposta, segurança alimentar, o que falta na despensa, o que perde margem.
import type { HaccpAlert } from "@/lib/haccp-alerts";

export interface ReservaPendente {
  customer_name: string;
  party_size: number;
  reserved_at: string;
  created_at: string;
  notes: string | null;
}

export interface EntradaLeitura {
  fuso: string;
  pendentes: number;
  primeira: ReservaPendente | null;
  alertas: HaccpAlert[];
  emFalta: { name: string; stock_qty: number; low_stock_threshold: number | null; unit: string }[];
  abaixo: { name: string; marginPct: number | null }[];
  alvo: number;
  semana: { reservas: number; pessoas: number };
}

export interface LeituraCasa {
  tema: "reservas" | "haccp" | "despensa" | "margens" | "nada";
  havia: { origem: string; texto: string };
  titulo: string;
  frase: string;
  sub?: string;
  acao?: { to: string; texto: string };
}

const s = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;
const num = (n: number) => n.toLocaleString("pt-PT", { maximumFractionDigits: 2 });

export function lerCasa(e: EntradaLeitura): LeituraCasa {
  if (e.pendentes > 0 && e.primeira) {
    const r = e.primeira;
    const dia = (iso: string, o: Intl.DateTimeFormatOptions) =>
      new Date(iso).toLocaleString("pt-PT", { timeZone: e.fuso, ...o });
    const quando = `${dia(r.reserved_at, { day: "numeric", month: "long" })}, ${dia(r.reserved_at, { hour: "2-digit", minute: "2-digit" })}`;
    return {
      tema: "reservas",
      havia: {
        origem: `Pedido a ${dia(r.created_at, { day: "numeric", month: "long" })}`,
        texto: [`${r.customer_name}, ${s(r.party_size, "pessoa", "pessoas")}`, quando, r.notes?.trim()].filter(Boolean).join("\n"),
      },
      titulo: "Reservas",
      frase: `${s(e.pendentes, "reserva", "reservas")} por confirmar.`,
      sub: e.pendentes > 1 ? `A primeira a chegar é a de ${r.customer_name}.` : undefined,
      acao: { to: "/disponibilidade", texto: "Abrir reservas" },
    };
  }
  if (e.alertas.length > 0) {
    const n = e.alertas.length;
    return {
      tema: "haccp",
      havia: { origem: "Registos HACCP", texto: e.alertas[0].text },
      titulo: "HACCP",
      frase: n === 1 ? "Falta tratar deste alerta." : `Faltam tratar ${n} alertas.`,
      acao: { to: e.alertas[0].to, texto: "Abrir HACCP" },
    };
  }
  if (e.emFalta.length > 0) {
    return {
      tema: "despensa",
      havia: {
        origem: "Saldo e mínimo da despensa",
        texto: e.emFalta.slice(0, 4).map((i) => `${i.name}: ${num(i.stock_qty)} ${i.unit}, mínimo ${num(i.low_stock_threshold ?? 0)}`).join("\n"),
      },
      titulo: "Despensa",
      frase: `${s(e.emFalta.length, "ingrediente", "ingredientes")} para repor.`,
      acao: { to: "/despensa", texto: "Abrir despensa" },
    };
  }
  if (e.abaixo.length > 0) {
    return {
      tema: "margens",
      havia: {
        origem: "Fichas técnicas",
        texto: e.abaixo.slice(0, 4).map((p) => `${p.name}: margem ${num(Math.round(p.marginPct ?? 0))}%`).join("\n"),
      },
      titulo: "Margens",
      frase: `${s(e.abaixo.length, "prato", "pratos")} abaixo do alvo.`,
      sub: `Alvo da casa: ${num(e.alvo)}%.`,
      acao: { to: "/margens", texto: "Abrir margens" },
    };
  }
  return {
    tema: "nada",
    havia: { origem: "Esta semana", texto: `${s(e.semana.reservas, "reserva", "reservas")}, ${s(e.semana.pessoas, "pessoa", "pessoas")}` },
    titulo: "A casa",
    frase: "Nada à espera.",
    sub: "Sem reservas por confirmar, alertas HACCP, faltas na despensa nem pratos abaixo do alvo.",
  };
}
