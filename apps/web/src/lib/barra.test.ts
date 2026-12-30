import { describe, expect, it, vi } from "vitest";
import { focoPreso, ligaFecho } from "./barra";
import { corresponde, limpar } from "./pesquisa";

describe("focoPreso", () => {
  const l = ["a", "b", "c"];
  it("dá a volta nas pontas e deixa o meio ao navegador", () => {
    expect(focoPreso(l, "c", false)).toBe("a");
    expect(focoPreso(l, "a", true)).toBe("c");
    expect(focoPreso(l, "b", false)).toBeNull();
    expect(focoPreso(l, null, false)).toBe("a");
    expect(focoPreso([], null, false)).toBeNull();
  });
});

describe("ligaFecho", () => {
  function preparar() {
    const doc = new EventTarget();
    const caixa = { open: true, contains: (n: unknown) => n === "dentro", focar: vi.fn() };
    const desligar = ligaFecho(caixa, doc);
    const tecla = (key: string) => doc.dispatchEvent(Object.assign(new Event("keydown"), { key }));
    return { doc, caixa, desligar, tecla };
  }
  it("Escape fecha e devolve o foco; outra tecla não", () => {
    const { caixa, tecla } = preparar();
    tecla("a");
    expect(caixa.open).toBe(true);
    tecla("Escape");
    expect(caixa.open).toBe(false);
    expect(caixa.focar).toHaveBeenCalledOnce();
  });
  it("clicar fora fecha; depois de desligado, nada acontece", () => {
    const { doc, caixa, desligar } = preparar();
    doc.dispatchEvent(new Event("pointerdown"));
    expect(caixa.open).toBe(false);
    caixa.open = true;
    desligar();
    doc.dispatchEvent(new Event("pointerdown"));
    expect(caixa.open).toBe(true);
  });
});

describe("pesquisa", () => {
  it("ignora acentos, maiúsculas e a ordem das palavras", () => {
    expect(corresponde("Açorda de Camarão", "camarao acorda")).toBe(true);
    expect(corresponde("Açorda de Camarão", "bacalhau")).toBe(false);
  });
  it("tira o que partia o filtro ou valia por tudo", () => {
    expect(limpar(' Ana, (Silva)% _"x" ')).toBe("Ana Silva x");
    expect(limpar("%%")).toBe("");
  });
});
