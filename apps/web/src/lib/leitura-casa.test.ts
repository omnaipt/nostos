import { describe, expect, it } from "vitest";
import { lerCasa, type EntradaLeitura } from "./leitura-casa";

const base: EntradaLeitura = { fuso: "Europe/Lisbon", pendentes: 0, primeira: null, alertas: [], emFalta: [], abaixo: [], alvo: 65, semana: { reservas: 12, pessoas: 34 } };
const reserva = { customer_name: "Cliente Inventado", party_size: 4, reserved_at: "2026-07-02T19:30:00Z", created_at: "2026-06-30T10:00:00Z", notes: " Mesa à janela " };
const alerta = { kind: "nc_overdue" as const, text: "Frigorífico 2 sem resposta", to: "/haccp/nc" };
const falta = { name: "Azeite", stock_qty: 1.5, low_stock_threshold: 5, unit: "l" };

describe("lerCasa", () => {
  it("quem espera resposta vem primeiro, com a hora no fuso da casa", () => {
    const l = lerCasa({ ...base, pendentes: 3, primeira: reserva, alertas: [alerta], emFalta: [falta] });
    expect(l.havia).toEqual({ origem: "Pedido a 30 de junho", texto: "Cliente Inventado, 4 pessoas\n2 de julho, 20:30\nMesa à janela" });
    expect(l.frase).toBe("3 reservas por confirmar.");
  });
  it("uma só reserva", () => expect(lerCasa({ ...base, pendentes: 1, primeira: { ...reserva, notes: null } })).toMatchObject({ frase: "1 reserva por confirmar.", sub: undefined }));
  it("depois a segurança alimentar, com o caminho do alerta", () => expect(lerCasa({ ...base, alertas: [alerta], emFalta: [falta] })).toMatchObject({ tema: "haccp", havia: { texto: alerta.text }, acao: { to: "/haccp/nc" } }));
  it("depois a despensa", () => expect(lerCasa({ ...base, emFalta: [falta], abaixo: [{ name: "Arroz", marginPct: 40 }] })).toMatchObject({ tema: "despensa", havia: { texto: "Azeite: 1,5 l, mínimo 5" }, frase: "1 ingrediente para repor." }));
  it("depois as margens", () => expect(lerCasa({ ...base, abaixo: [{ name: "Arroz", marginPct: 40.4 }] })).toMatchObject({ havia: { texto: "Arroz: margem 40%" }, frase: "1 prato abaixo do alvo." }));
  it("sem nada pendente, di-lo e não inventa ação", () => { const l = lerCasa(base); expect(l.frase).toBe("Nada à espera."); expect(l.acao).toBeUndefined(); });
});
