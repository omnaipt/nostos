import { describe, expect, it } from "vitest";
import { AJUDA, ajudaDoEcra, ancora, ecrasDe } from "./ajuda";
import { MEMBER_ROLES } from "./roles";

describe("ajuda", () => {
  it("nenhum ecrã fica sem texto e nenhum texto fica sem ecrã", () => {
    const vistos = new Set(MEMBER_ROLES.flatMap(ecrasDe));
    expect([...vistos].filter((r) => !AJUDA[r])).toEqual([]);
    expect(Object.keys(AJUDA).filter((r) => !vistos.has(r))).toEqual([]);
  });
  it.each(Object.entries(AJUDA))("%s diz para que serve, como se faz e a que ter atenção", (_, a) => {
    expect(a.titulo && a.serve).toBeTruthy();
    expect(a.tarefas.length).toBeGreaterThan(0);
    for (const t of a.tarefas) for (const p of t.passos) expect(p.length).toBeLessThanOrEqual(140);
    expect(a.atencao.length).toBeGreaterThan(0);
    expect(JSON.stringify(a)).not.toMatch(/[–—]|\b(você|clique)\b/i);
  });
  it("cada perfil só tem no guia o que vê", () => {
    expect(ecrasDe("consultor")).toEqual(["/haccp", "/haccp/nc", "/haccp/pontos", "/haccp/fornecedores", "/conta"]);
    expect(ecrasDe("balcao")).not.toContain("/margens");
    const dono = ecrasDe("owner");
    expect(new Set(dono.map(ancora)).size).toBe(dono.length);
  });
  it("uma página interior usa o texto do seu ecrã", () => {
    expect(ajudaDoEcra("/haccp/nc/abc")?.titulo).toBe("HACCP, Não conformidades");
    expect(ajudaDoEcra("/haccp/registar/x")?.titulo).toBe("HACCP");
    expect(ajudaDoEcra("/ementa/rever/x")?.titulo).toBe("Ementa");
    expect(ajudaDoEcra("/pesquisa")).toBeNull();
  });
});
