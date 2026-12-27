import * as React from "react";
import { Link } from "react-router-dom";
import { DESCRITOR, MEANDRO, PALAVRA } from "./logotipo-aplicacao";
import { LOGOS } from "./logotipos";

// Peças comuns do site público da marca nostos (página da marca e páginas
// curtas das verticais). Tokens em .nostos-site (index.css); cada página só
// escolhe o acento. Textos aprovados a 13-11-2026.

export type Vertical = "rest" | "urbs" | "pulse" | "corps";

// O contacto faz-se no formulário de omnai.pt, que entra no CRM; o assunto chega preenchido.
export const contacto = (produto?: Vertical) => `https://omnai.pt/${produto ? `?assunto=${produto}` : ""}#convite`;

export const botaoPrincipal =
  "inline-flex items-center justify-center rounded-[12px] bg-[var(--acento)] px-6 py-3 text-base font-semibold text-[var(--acento-texto)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--acento)] focus-visible:ring-offset-2";

export const botaoSecundario =
  "inline-flex items-center justify-center rounded-[12px] border border-[var(--borda-controlo)] bg-[var(--botao)] px-6 py-3 text-base font-semibold text-[var(--titulo)] transition-colors hover:border-[var(--titulo)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--titulo)] focus-visible:ring-offset-2";

// Botão sobre o painel de cada produto: a cor viva, com o texto em tinta.
export const botaoVivo =
  "inline-flex items-center justify-center rounded-[12px] bg-[var(--agora)] px-6 py-3 text-base font-semibold text-[var(--tinta)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--havia)]";

// Título, descrição e ícone por página (a SPA tem um só index.html). Na geração
// de HTML estático (src/prerender.tsx) os valores ficam em metaAtual.
export const metaAtual = { titulo: "", descricao: "" };
export function usePageMeta(titulo: string, descricao: string, icone: Vertical | "nostos" = "nostos") {
  if (import.meta.env.SSR) {
    metaAtual.titulo = titulo;
    metaAtual.descricao = descricao;
  }
  React.useEffect(() => {
    document.title = titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", descricao);
    // O ícone da aplicação volta ao sair do site da marca.
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    link?.setAttribute("href", `/brand/site/icone-${icone}.svg`);
    return () => link?.setAttribute("href", "/favicon.svg");
  }, [titulo, descricao, icone]);
}

// Navegação entre a página da marca e as páginas das verticais (14-11-2026):
// cada página de vertical abre no início; "Voltar" leva à página da marca no
// sítio onde o visitante estava.
export const VOLTAR = { voltar: true } as const;
const CHAVE_POSICAO = "nostos-marca-posicao";

export function guardarPosicaoDaMarca() {
  try {
    sessionStorage.setItem(CHAVE_POSICAO, String(window.scrollY));
  } catch {
    /* sem armazenamento: a página da marca abre no início */
  }
}

export function lerPosicaoDaMarca(): number | null {
  try {
    const y = sessionStorage.getItem(CHAVE_POSICAO);
    return y === null ? null : Number(y);
  } catch {
    return null;
  }
}

// Abre a página no início, salvo quando o endereço traz uma âncora.
export function useInicioDaPagina() {
  React.useLayoutEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);
}

// ANTERIOR, só para a aplicação de restaurantes. No site da marca usa-se LogoProduto.
// Logótipo desenhado de cada vertical, igual em todas: meandro e descritor no
// acento da vertical, palavra "nostos" sempre na mesma cor (14-11-2026).
export function Logotipo({ vertical, className }: { vertical: Vertical; className?: string }) {
  const acento = `var(--acento-${vertical})`;
  return (
    <svg
      viewBox="0 0 300 120"
      role="img"
      aria-label={"nostos " + vertical}
      className={className ?? "h-14 w-auto"}
    >
      <path d={MEANDRO} fill="none" stroke={acento} strokeWidth="9.18" />
      {PALAVRA.map((d) => (
        <path key={d.slice(0, 24)} d={d} fill="var(--palavra)" />
      ))}
      {/* Versão para tamanhos reduzidos: o descritor do lockup oficial (12,5 em
          120 de altura) fica ilegível num cabeçalho, por isso cresce 2 vezes
          a partir da margem esquerda, sem mexer no meandro nem na palavra. */}
      <g transform="translate(101.6 108) scale(2) translate(-101.6 -101.5)">
        {DESCRITOR[vertical].map((d, i) => (
          <path key={i} d={d} fill={acento} />
        ))}
      </g>
    </svg>
  );
}

// Logótipo oficial de cada produto. A partir de 640 px o n tem mais de 26 px de
// altura e leva as duas cores; abaixo disso usa-se a versão de uma cor (manual).
export function LogoProduto({ vertical, escuro }: { vertical: Vertical; escuro?: boolean }) {
  const logo = LOGOS[vertical];
  return (
    <>
      <img src={escuro ? logo.branco : logo.umaCor} alt={"nostos " + vertical} className="h-9 w-auto self-start sm:hidden" />
      <img src={escuro ? logo.escuro : logo.cor} alt={"nostos " + vertical} className="hidden h-[52px] w-auto self-start sm:block" />
    </>
  );
}

// Cabeçalho igual em todas as páginas de vertical: logótipo à esquerda;
// "Todos os produtos" e, quando o produto tem aplicação, "Entrar" à direita.
export type Entrar = { href: string; interno?: boolean };

export function CabecalhoVertical({ vertical, entrar }: { vertical: Vertical; entrar?: Entrar }) {
  const classeEntrar =
    "inline-flex items-center justify-center min-h-11 whitespace-nowrap rounded-[12px] border border-[var(--borda-controlo)] bg-[var(--botao)] px-4 py-2 text-sm font-semibold text-[var(--titulo)] transition-colors hover:border-[var(--titulo)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--titulo)] focus-visible:ring-offset-2";
  return (
    <header className="container flex flex-wrap items-center justify-between gap-x-3 py-4 sm:py-6">
      <Link to="/" state={VOLTAR} aria-label="nostos, página da marca" className="flex min-h-11 shrink-0 items-center">
        <LogoProduto vertical={vertical} />
      </Link>
      {/* No telemóvel, "Todos os produtos" passa para a segunda linha. */}
      <div className="contents sm:flex sm:items-center sm:gap-5">
        <Link
          to="/"
          state={VOLTAR}
          className="order-last inline-flex min-h-11 w-full items-center whitespace-nowrap text-sm sm:order-none sm:w-auto font-medium text-[var(--texto-2)] underline-offset-4 hover:underline"
        >
          Todos os produtos
        </Link>
        {entrar &&
          (entrar.interno ? (
            <Link to={entrar.href} className={classeEntrar}>
              Entrar
            </Link>
          ) : (
            <a href={entrar.href} className={classeEntrar}>
              Entrar
            </a>
          ))}
      </div>
    </header>
  );
}

export function Rodape({ produto }: { produto?: Vertical }) {
  return (
    <footer className="border-t border-[var(--regua)] py-10">
      <div className="container space-y-2 text-sm text-[var(--texto-2)]">
        {produto && <p>nostos {produto} · um produto nostos</p>}
        <p>
          nostos é uma marca da Omnai Consulting, Lda. · NIPC 519270592 · Rua dos Janotas 12, 3.º B,
          2715-094 Pero Pinheiro ·{" "}
          <a className="underline underline-offset-2" href="mailto:hello@omnai.pt">
            hello@omnai.pt
          </a>{" "}
          ·{" "}
          <a className="underline underline-offset-2" href="https://omnai.pt">
            omnai.pt
          </a>{" "}
          ·{" "}
          <Link className="underline underline-offset-2" to="/privacidade">
            Política de privacidade
          </Link>
        </p>
      </div>
    </footer>
  );
}

// Painel de abertura de cada produto: a cor do que já existia, com a cor viva no botão.
export function TopoProduto({ children }: { children: React.ReactNode }) {
  return (
    <section className="container">
      <div className="rounded-[20px] bg-[var(--havia)] px-6 py-10 text-white sm:px-14 sm:py-16 lg:px-20 lg:py-20">
        <div className="max-w-3xl">{children}</div>
      </div>
    </section>
  );
}

export const tituloTopo = "text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-balance sm:text-6xl";
export const textoTopo = "mt-6 max-w-2xl text-lg leading-relaxed";

// Moldura de uma página curta de vertical: cabeçalho com o lockup, conteúdo e rodapé.
export function PaginaVertical({
  vertical,
  entrar,
  topo,
  children,
}: {
  vertical: Vertical;
  entrar?: Entrar;
  topo: React.ReactNode;
  children: React.ReactNode;
}) {
  useInicioDaPagina();
  return (
    <div
      className="nostos-site min-h-screen bg-[var(--fundo)] text-[var(--texto)] antialiased"
      data-produto={vertical}
    >
      <CabecalhoVertical vertical={vertical} entrar={entrar} />
      <main className="pb-20">
        <TopoProduto>{topo}</TopoProduto>
        <div className="container max-w-3xl">
        {children}
        <p className="mt-14">
          <Link to="/" state={VOLTAR} className={botaoSecundario}>
            Voltar a nostos.pt
          </Link>
        </p>
        </div>
      </main>
      <Rodape produto={vertical} />
    </div>
  );
}

// Perguntas que o produto responde: a pergunta em destaque, a resposta ao lado.
export function Perguntas({ titulo, itens }: { titulo: string; itens: [string, string][] }) {
  return (
    <section className="mt-16">
      <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[var(--titulo)] text-balance sm:text-4xl">{titulo}</h2>
      <dl className="mt-6 divide-y divide-[var(--regua)] border-y border-[var(--regua)]">
        {itens.map(([pergunta, resposta]) => (
          <div key={pergunta} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-2">
            <dt className="text-lg font-semibold leading-snug text-[var(--titulo)]">{pergunta}</dt>
            <dd className="leading-relaxed">{resposta}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// Convite no fim de cada página de produto.
export function Convite({ vertical, titulo, texto }: { vertical: Vertical; titulo: string; texto: string }) {
  return (
    <section className="mt-16 rounded-[20px] bg-[var(--havia)] px-6 py-10 text-white sm:px-12 sm:py-12">
      <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-balance sm:text-4xl">{titulo}</h2>
      <p className="mt-4 text-lg leading-relaxed">{texto}</p>
      <a href={contacto(vertical)} className={botaoVivo + " mt-7"}>
        Fale connosco
      </a>
    </section>
  );
}

export function Bloco({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 border-t border-[var(--regua)] pt-6">
      <h2 className="text-xl font-bold tracking-[-0.015em] text-[var(--titulo)]">{titulo}</h2>
      <div className="mt-3 leading-relaxed text-[var(--texto)]">{children}</div>
    </section>
  );
}

export function Lista({ itens }: { itens: string[] }) {
  return (
    <ul className="space-y-2">
      {itens.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--titulo)]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// Estado como etiqueta com ponto de cor (regra da marca).
export function Estado({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--texto-2)]">
      <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--acento)]" aria-hidden="true" />
      {children}
    </span>
  );
}
