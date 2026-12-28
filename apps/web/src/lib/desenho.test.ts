import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// A cópia do Rest tem de ser igual à fonte comum em desenho/ (README lá).
describe("desenho comum Nostos", () => {
  it("nostos-ponte.css do Rest é igual à fonte", () => {
    const fonte = readFileSync(resolve(__dirname, "../../../../desenho/nostos-ponte.css"), "utf8");
    const copia = readFileSync(resolve(__dirname, "../nostos-ponte.css"), "utf8");
    expect(copia).toBe(fonte);
  });
});
