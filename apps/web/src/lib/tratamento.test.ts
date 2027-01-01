import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

// A aplicação trata a equipa do restaurante por tu (sprint 10). As páginas do cliente final e as do site da marca
// tratam por você, e ficam de fora.
const FORA = /(pages\/(Marca|Urbs|Pulse|Corps|Privacidade|Landing|Public\w+)\.tsx|components\/(site|public)\/|lib\/i18n|\.test\.)/;
const FORMAL = /["'`>\s.(](Escolha|Confirme|Tente|Verifique|Carregue|Escreva|Adicione|Crie|Defina|Guarde|Peça|Indique|Preencha|Registe|Recarregue|Reveja|Descreva|Volte|Toque|Mantenha)\s/;
const ficheiros = (d: string): string[] => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? ficheiros(join(d, n)) : /\.tsx?$/.test(n) ? [join(d, n)] : []));

describe("tratamento por tu na aplicação", () => {
  it("nenhum texto da aplicação trata por você", () => {
    const raiz = join(__dirname, ".."), faltas: string[] = [];
    for (const f of ficheiros(raiz)) {
      if (FORA.test(f.replace(/\\/g, "/"))) continue;
      readFileSync(f, "utf8").split("\n").forEach((l, i) => { if (!/^\s*(\/\/|\*|\/\*|\{\/\*)/.test(l) && FORMAL.test(l)) faltas.push(`${f.slice(raiz.length)}:${i + 1} ${l.trim().slice(0, 90)}`); });
    }
    expect(faltas).toEqual([]);
  });
});
