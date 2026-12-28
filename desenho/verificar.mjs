// Compara cópias locais de nostos-tokens.css / nostos-ponte.css com a fonte em omnaipt/nostos (desenho/).
// Uso: node verificar.mjs caminho/nostos-ponte.css [caminho/nostos-tokens.css ...]. Sai com 1 se alguma diferir.
import { readFileSync } from "node:fs";
import { basename } from "node:path";

const FONTE = "https://raw.githubusercontent.com/omnaipt/nostos/main/desenho/";
let diferentes = 0;
for (const caminho of process.argv.slice(2)) {
  const nome = basename(caminho);
  const resposta = await fetch(FONTE + nome);
  if (!resposta.ok) {
    console.error(`${nome}: não existe na fonte (${resposta.status})`);
    diferentes += 1;
    continue;
  }
  const igual = (await resposta.text()) === readFileSync(caminho, "utf8");
  console.log(`${igual ? "igual    " : "DIFERENTE"} ${caminho}`);
  if (!igual) diferentes += 1;
}
process.exit(diferentes ? 1 : 0);
