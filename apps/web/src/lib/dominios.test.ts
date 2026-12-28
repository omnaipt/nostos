import { describe, expect, it } from "vitest";
import { destinoCorreto, ehCaminhoDoSite, ladoDoHost, ligacaoParaRest, origemDoRest } from "./dominios";

describe("domínios nostos.pt e rest.nostos.pt", () => {
  it("identifica o lado pelo host", () => {
    expect(ladoDoHost("nostos.pt")).toBe("marca");
    expect(ladoDoHost("www.nostos.pt")).toBe("marca");
    expect(ladoDoHost("rest.nostos.pt")).toBe("rest");
    expect(ladoDoHost("nostos-git-x.vercel.app")).toBe("ambos");
    expect(ladoDoHost("localhost:8080")).toBe("ambos");
  });

  it("separa páginas do site e da aplicação", () => {
    expect(ehCaminhoDoSite("/")).toBe(true);
    expect(ehCaminhoDoSite("/rest")).toBe(true);
    expect(ehCaminhoDoSite("/privacidade")).toBe(true);
    expect(ehCaminhoDoSite("/restaurantes")).toBe(false);
    expect(ehCaminhoDoSite("/r/lota-do-cais")).toBe(false);
    expect(ehCaminhoDoSite("/m/lota/levar")).toBe(false);
    expect(ehCaminhoDoSite("/inicio")).toBe(false);
  });

  it("manda a aplicação aberta em nostos.pt para rest.nostos.pt, com o resto do endereço", () => {
    expect(destinoCorreto("nostos.pt", "/m/lota", "?lang=en")).toBe("https://rest.nostos.pt/m/lota?lang=en");
    expect(destinoCorreto("nostos.pt", "/repor-password", "#access_token=x")).toBe(
      "https://rest.nostos.pt/repor-password#access_token=x",
    );
    expect(destinoCorreto("nostos.pt", "/")).toBeNull();
    expect(destinoCorreto("nostos.pt", "/rest")).toBeNull();
  });

  it("manda o site aberto em rest.nostos.pt para nostos.pt, mas a raiz fica na aplicação", () => {
    expect(destinoCorreto("rest.nostos.pt", "/rest")).toBe("https://nostos.pt/rest");
    expect(destinoCorreto("rest.nostos.pt", "/privacidade")).toBe("https://nostos.pt/privacidade");
    expect(destinoCorreto("rest.nostos.pt", "/")).toBeNull();
    expect(destinoCorreto("rest.nostos.pt", "/inicio")).toBeNull();
  });

  it("não mexe nas pré-visualizações", () => {
    expect(destinoCorreto("nostos-git-x.vercel.app", "/inicio")).toBeNull();
    expect(destinoCorreto("nostos-git-x.vercel.app", "/rest")).toBeNull();
  });

  it("as ligações partilhadas pelo restaurante saem sempre de rest.nostos.pt em produção", () => {
    expect(origemDoRest("nostos.pt")).toBe("https://rest.nostos.pt");
    expect(origemDoRest("rest.nostos.pt")).toBe("https://rest.nostos.pt");
    expect(ligacaoParaRest("/inicio", "nostos.pt")).toEqual({ href: "https://rest.nostos.pt/inicio", interno: false });
    expect(ligacaoParaRest("/inicio", "localhost:8080")).toEqual({ href: "/inicio", interno: true });
  });
});
