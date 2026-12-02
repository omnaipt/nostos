import { describe, expect, it } from "vitest";
import { destinoPorHost } from "./hosts";

describe("destinoPorHost", () => {
  it("no site, as páginas da marca e as públicas ficam onde estão", () => {
    for (const p of ["/", "/rest", "/urbs", "/pulse", "/corps", "/r/loja", "/m/loja", "/m/loja/levar"]) {
      expect(destinoPorHost("nostos.pt", p)).toBeNull();
      expect(destinoPorHost("www.nostos.pt", p)).toBeNull();
    }
  });
  it("no site, a aplicação salta para rest.nostos.pt e leva o resto do endereço", () => {
    expect(destinoPorHost("nostos.pt", "/login")).toBe("https://rest.nostos.pt/login");
    expect(destinoPorHost("nostos.pt", "/inicio")).toBe("https://rest.nostos.pt/inicio");
    expect(destinoPorHost("nostos.pt", "/haccp/nc/1", "?a=1", "#x")).toBe(
      "https://rest.nostos.pt/haccp/nc/1?a=1#x",
    );
  });
  it("no site, uma reposição de palavra-passe devolvida à raiz segue para a aplicação", () => {
    expect(destinoPorHost("nostos.pt", "/", "", "#access_token=t&type=recovery")).toBe(
      "https://rest.nostos.pt/repor-password#access_token=t&type=recovery",
    );
  });
  it("na aplicação, as páginas da marca voltam ao site", () => {
    expect(destinoPorHost("rest.nostos.pt", "/corps")).toBe("https://nostos.pt/corps");
    expect(destinoPorHost("rest.nostos.pt", "/rest")).toBe("https://nostos.pt/rest");
  });
  it("na aplicação, a raiz, o painel e as públicas não saltam", () => {
    for (const p of ["/", "/inicio", "/login", "/balcao", "/r/loja", "/m/loja"]) {
      expect(destinoPorHost("rest.nostos.pt", p)).toBeNull();
    }
  });
  it("noutros endereços nada salta", () => {
    for (const p of ["/", "/login", "/inicio", "/corps"]) {
      expect(destinoPorHost("localhost", p)).toBeNull();
      expect(destinoPorHost("nostos-abc-omnai1.vercel.app", p)).toBeNull();
    }
  });
});
