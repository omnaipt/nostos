// Pesquisa da barra. Puro: o que se escreve e como se compara.
export const MINIMO = 2;

// O que vai num filtro ilike do PostgREST: sem os sinais que o partiam nem os que valem por qualquer texto.
export const limpar = (q: string) => q.replace(/[,()"\\%_*:]/g, " ").replace(/\s+/g, " ").trim().slice(0, 100);

const simples = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt");

// Sem acentos nem maiúsculas, e todas as palavras em qualquer ordem: "acorda" encontra "Açorda de camarão".
export function corresponde(texto: string, q: string): boolean {
  const t = simples(texto);
  return simples(q)
    .split(/\s+/)
    .filter(Boolean)
    .every((p) => t.includes(p));
}
