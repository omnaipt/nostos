import { describe, expect, it } from "vitest";
import { canAccess, canManagePantry, homeForRole, MEMBER_ROLES, menuAtivo, menusDe, novaReservaDe, pesquisaDe, separadorAtivo, separadoresDe, veDefinicoes, type MemberRole } from "./roles";

describe("canManagePantry (item 4)", () => {
  it("owner, gestor e cozinha gerem a despensa", () => {
    expect(canManagePantry("owner")).toBe(true);
    expect(canManagePantry("gestor")).toBe(true);
    expect(canManagePantry("cozinha")).toBe(true);
  });
  it("balcão e consultor não", () => {
    expect(canManagePantry("balcao")).toBe(false);
    expect(canManagePantry("consultor")).toBe(false);
  });
});

describe("canAccess", () => {
  it("owner e gestor acedem a tudo", () => {
    for (const role of ["owner", "gestor"] as MemberRole[]) {
      for (const path of ["/inicio", "/disponibilidade", "/balcao", "/ementa", "/margens", "/despensa", "/definicoes"]) {
        expect(canAccess(role, path)).toBe(true);
      }
    }
  });

  it("balcão vê só Balcão e Clientes", () => {
    expect(canAccess("balcao", "/balcao")).toBe(true);
    expect(canAccess("balcao", "/clientes")).toBe(true);
    expect(canAccess("balcao", "/margens")).toBe(false);
    expect(canAccess("balcao", "/despensa")).toBe(false);
    expect(canAccess("balcao", "/definicoes")).toBe(false);
    expect(canAccess("balcao", "/inicio")).toBe(false);
  });

  it("cozinha vê ementa/despensa/entradas/inventário, não reservas nem margens", () => {
    expect(canAccess("cozinha", "/ementa")).toBe(true);
    expect(canAccess("cozinha", "/despensa")).toBe(true);
    expect(canAccess("cozinha", "/entradas")).toBe(true);
    expect(canAccess("cozinha", "/inventario")).toBe(true);
    expect(canAccess("cozinha", "/disponibilidade")).toBe(false);
    expect(canAccess("cozinha", "/margens")).toBe(false);
    expect(canAccess("cozinha", "/balcao")).toBe(false);
  });

  it("cozinha e balcão acedem ao HACCP e às suas sub-rotas", () => {
    expect(canAccess("cozinha", "/haccp")).toBe(true);
    expect(canAccess("cozinha", "/haccp/registar/x")).toBe(true);
    expect(canAccess("balcao", "/haccp")).toBe(true);
    expect(canAccess("balcao", "/haccp/recepcao")).toBe(true);
  });

  it("consultor só acede a /haccp e suas sub-rotas, mais nada", () => {
    expect(canAccess("consultor", "/haccp")).toBe(true);
    expect(canAccess("consultor", "/haccp/nc/abc")).toBe(true);
    expect(canAccess("consultor", "/haccp/pontos")).toBe(true);
    expect(canAccess("consultor", "/inicio")).toBe(false);
    expect(canAccess("consultor", "/balcao")).toBe(false);
    expect(canAccess("consultor", "/despensa")).toBe(false);
    expect(canAccess("consultor", "/definicoes")).toBe(false);
    // '/haccp' não casa por prefixo cru: uma rota irmã não pertence ao consultor.
    expect(canAccess("consultor", "/haccpxpto")).toBe(false);
  });

  it("consultor não alcança as sub-rotas de escrita do HACCP nem por URL", () => {
    expect(canAccess("consultor", "/haccp/registar/x")).toBe(false);
    expect(canAccess("consultor", "/haccp/recepcao")).toBe(false);
    // ... mas a cozinha (escrita) acede a essas mesmas rotas.
    expect(canAccess("cozinha", "/haccp/registar/x")).toBe(true);
    expect(canAccess("cozinha", "/haccp/recepcao")).toBe(true);
  });

  it("sub-rotas herdam do prefixo; '/' casa exacto", () => {
    expect(canAccess("cozinha", "/ementa/rever/abc")).toBe(true);
    expect(canAccess("owner", "/ementa/rever/abc")).toBe(true);
    // '/' não deve casar sub-rotas por prefixo
    expect(canAccess("balcao", "/balcaoxpto")).toBe(false);
  });
});

describe("homeForRole", () => {
  it("balcão abre no /balcao, cozinha na ementa, owner/gestor no Início", () => {
    expect(homeForRole("balcao")).toBe("/balcao");
    expect(homeForRole("cozinha")).toBe("/ementa");
    expect(homeForRole("owner")).toBe("/inicio");
    expect(homeForRole("gestor")).toBe("/inicio");
  });
  it("consultor abre no HACCP", () => {
    expect(homeForRole("consultor")).toBe("/haccp");
  });
});

describe("menus (sprint 09)", () => {
  const rotulos = (r: MemberRole) => menusDe(r).map((m) => m.rotulo);
  it("cada perfil tem os menus do mapa aprovado, por ordem", () => {
    const oito = ["Hoje", "Reservas", "Balcão", "Clientes", "Ementa", "Despensa", "HACCP", "Resultados"];
    expect(rotulos("owner")).toEqual(oito);
    expect(rotulos("gestor")).toEqual(oito);
    expect(rotulos("balcao")).toEqual(["Balcão", "Clientes", "HACCP"]);
    expect(rotulos("cozinha")).toEqual(["Ementa", "Despensa", "HACCP"]);
    expect(rotulos("consultor")).toEqual(["HACCP"]);
  });
  it("nenhum perfil chega a mais nem a menos ecrãs do que antes da barra", () => {
    const antes: Record<MemberRole, string[]> = {
      owner: ["/inicio", "/disponibilidade", "/balcao", "/ementa", "/margens", "/estatisticas", "/despensa", "/entradas", "/inventario", "/haccp", "/fecho-dia", "/clientes", "/definicoes"],
      gestor: ["/inicio", "/disponibilidade", "/balcao", "/ementa", "/margens", "/estatisticas", "/despensa", "/entradas", "/inventario", "/haccp", "/fecho-dia", "/clientes", "/definicoes"],
      balcao: ["/balcao", "/clientes", "/haccp"],
      cozinha: ["/ementa", "/despensa", "/entradas", "/inventario", "/haccp"],
      consultor: ["/haccp"],
    };
    for (const r of MEMBER_ROLES) {
      const naBarra = new Set([...menusDe(r).flatMap((m) => [m.rota, ...m.separadores.map((x) => x.rota)]).map((x) => (x.startsWith("/haccp") ? "/haccp" : x)), ...(veDefinicoes(r) ? ["/definicoes"] : [])]);
      expect([...naBarra].sort()).toEqual([...antes[r]].sort());
      for (const p of antes.owner) expect(canAccess(r, p)).toBe(antes[r].includes(p));
    }
  });
  it("todos têm a sua conta e a ajuda", () => {
    for (const r of MEMBER_ROLES) for (const p of ["/conta", "/ajuda"]) expect(canAccess(r, p)).toBe(true);
  });
  it("um ecrã acende o seu menu, mesmo sendo separador ou página interior", () => {
    expect(menuAtivo("/entradas")).toBe("/despensa");
    expect(menuAtivo("/fecho-dia")).toBe("/margens");
    expect(menuAtivo("/ementa/rever/x")).toBe("/ementa");
    expect(menuAtivo("/haccp/nc/x")).toBe("/haccp");
    for (const p of ["/definicoes", "/conta", "/pesquisa", "/ajuda", "/haccpxpto"]) expect(menuAtivo(p)).toBeNull();
  });
  it("os separadores são os do menu e só os que o perfil vê", () => {
    const r = (role: MemberRole, p: string) => separadoresDe(role, p).map((x) => x.rotulo);
    expect(r("cozinha", "/inventario")).toEqual(["Despensa", "Entradas", "Inventário"]);
    expect(r("owner", "/margens")).toEqual(["Margens", "Estatísticas", "Fecho do dia"]);
    expect(r("consultor", "/haccp")).toEqual(["Hoje", "Não conformidades", "Pontos", "Fornecedores"]);
    expect(r("owner", "/clientes")).toEqual([]);
    expect(separadorAtivo(separadoresDe("owner", "/haccp/nc/x"), "/haccp/nc/x")).toBe("/haccp/nc");
    expect(separadorAtivo(separadoresDe("owner", "/haccp"), "/haccp")).toBe("/haccp");
  });
  it("cria e pesquisa só onde pode entrar", () => {
    expect(novaReservaDe("owner")).toBe("/disponibilidade?nova=1");
    expect(novaReservaDe("balcao")).toBe("/balcao?nova=1");
    expect(novaReservaDe("cozinha")).toBeNull();
    expect(novaReservaDe("consultor")).toBeNull();
    expect(pesquisaDe("owner")).toEqual(["clientes", "reservas", "pratos", "ingredientes"]);
    expect(pesquisaDe("balcao")).toEqual(["clientes"]);
    expect(pesquisaDe("cozinha")).toEqual(["pratos", "ingredientes"]);
    expect(canAccess("consultor", "/pesquisa")).toBe(false);
    expect(canAccess("cozinha", "/pesquisa")).toBe(true);
  });
});
