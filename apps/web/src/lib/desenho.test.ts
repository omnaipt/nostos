import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// A cópia do Rest tem de ser igual à fonte comum em desenho/ (README lá).
describe("desenho comum Nostos", () => {
  it.each(["nostos-tokens.css", "nostos-ponte.css", "nostos-barra.css"])("%s do Rest é igual à fonte", (nome) => {
    const fonte = readFileSync(resolve(__dirname, "../../../../desenho", nome), "utf8");
    const copia = readFileSync(resolve(__dirname, "..", nome), "utf8");
    expect(copia).toBe(fonte);
  });
});
