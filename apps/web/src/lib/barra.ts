// Comportamento da barra comum Nostos: o mesmo dos outros produtos (pulse/lib/navegacao.ts). Puro e testado.

// No telemóvel a barra de baixo tem cinco lugares: os quatro primeiros menus e "Mais", que abre os restantes.
export const MENUS_EM_BAIXO = 4;

// Tab dentro do painel de ajuda: nas pontas devolve o elemento para onde o foco dá a volta; a meio, null.
export function focoPreso<T>(focaveis: T[], ativo: T | null, paraTras: boolean): T | null {
  if (focaveis.length === 0) return null;
  const i = ativo === null ? -1 : focaveis.indexOf(ativo);
  if (paraTras) return i <= 0 ? focaveis[focaveis.length - 1] : null;
  return i === -1 || i === focaveis.length - 1 ? focaveis[0] : null;
}

interface Caixa {
  open: boolean;
  contains(n: unknown): boolean;
  focar(): void;
}

// Fecha um <details> com Escape (devolve o foco ao botão) e ao clicar fora. Devolve a função que desliga.
export function ligaFecho(caixa: Caixa, documento: Pick<EventTarget, "addEventListener" | "removeEventListener">): () => void {
  const tecla = (e: Event) => {
    if ((e as KeyboardEvent).key !== "Escape" || !caixa.open) return;
    caixa.open = false;
    caixa.focar();
  };
  const fora = (e: Event) => {
    if (caixa.open && !caixa.contains(e.target)) caixa.open = false;
  };
  documento.addEventListener("keydown", tecla);
  documento.addEventListener("pointerdown", fora);
  return () => {
    documento.removeEventListener("keydown", tecla);
    documento.removeEventListener("pointerdown", fora);
  };
}
