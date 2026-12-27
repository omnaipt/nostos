import * as React from "react";
import { Link, useLocation, useNavigationType } from "react-router-dom";
import {
  LogoProduto,
  Rodape,
  botaoPrincipal,
  guardarPosicaoDaMarca,
  lerPosicaoDaMarca,
  usePageMeta,
  type Vertical,
} from "@/components/site/SiteChrome";
import { LOGO_NOSTOS } from "@/components/site/logotipos";
import { ComoConstruimos } from "@/components/site/ComoConstruimos";

// Página de entrada de nostos.pt: apresenta a marca e encaminha para cada
// vertical. Textos aprovados a 13-11-2026. O conteúdo de restaurantes vive em
// /rest. A entrada do nostos corps só existe em builds a partir de 01-12-2026.

type Entrada = { vertical: Vertical; paraQuem: string; linha: string; faz: string; estado: string };

const ENTRADAS: Entrada[] = [
  {
    vertical: "rest",
    paraQuem: "Restaurantes",
    linha: "Sabe quanto lhe custa o prato que mais vende?",
    faz: "Reservas sem comissões, menu digital e custo real de cada prato.",
    estado: "Restaurantes fundadores: 49 € por mês no primeiro ano",
  },
  {
    vertical: "urbs",
    paraQuem: "Ateliers de arquitetura",
    linha: "Que prazo da câmara acaba primeiro?",
    faz: "Processos de licenciamento com prazos, pedidos e verificação.",
    estado: "Em teste com gabinetes",
  },
  {
    vertical: "pulse",
    paraQuem: "Equipas comerciais",
    linha: "Quanto vale o que a sua equipa tem em aberto?",
    faz: "O CRM montado à volta da forma como a sua empresa vende.",
    estado: "Em uso na OMNAI e em teste num cliente",
  },
  ...(__NOSTOS_CORPS__
    ? [
        {
          vertical: "corps" as const,
          paraQuem: "Operações com pessoas e meios",
          linha: "Que turno de sábado vai ficar por cobrir?",
          faz: "Ponto, escalas e equipas de serviços que vivem das suas pessoas.",
          estado: "Em operação",
        },
      ]
    : []),
];

export default function Marca() {
  usePageMeta("nostos · software que conhece o seu negócio", __NOSTOS_DESCRICAO_MARCA__);

  // Quem volta de uma vertical (botão "Voltar" ou retrocesso do browser)
  // regressa ao sítio onde estava; quem chega de novo começa no início.
  const location = useLocation();
  const tipoDeNavegacao = useNavigationType();
  const aVoltar =
    tipoDeNavegacao === "POP" || (location.state as { voltar?: boolean } | null)?.voltar === true;
  React.useLayoutEffect(() => {
    const y = aVoltar ? lerPosicaoDaMarca() : null;
    window.scrollTo(0, y ?? 0);
    // Só na montagem: a posição é a do momento em que a página abre.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="nostos-site min-h-screen bg-[var(--fundo)] text-[var(--texto)] antialiased">
      {/* Sem "Entrar" aqui (David, 14-11-2026): a entrada faz-se dentro de cada
          produto, para levar à aplicação certa. */}
      <header className="container flex items-center py-6">
        <img src={LOGO_NOSTOS} alt="nostos" className="h-11 w-auto sm:h-[52px]" />
      </header>

      <main>
        <section className="container pb-16 pt-8 sm:pb-24 sm:pt-16">
          <h1 className="max-w-4xl text-5xl font-bold leading-[1.0] tracking-[-0.04em] text-[var(--titulo)] text-balance sm:text-7xl lg:text-8xl">
            Software que conhece o seu negócio.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed">
            Prazos, escalas, reservas, comissões: há trabalho que come horas à sua equipa todas as semanas. Cada
            produto Nostos parte dos registos que já tem, faz essa parte e mostra o que falta decidir.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--texto-2)]">
            Uns são feitos para um setor, como os restaurantes e os ateliers de arquitetura. Outros configuram-se para
            cada empresa.
          </p>
          <a href="#produtos" className={botaoPrincipal + " mt-8"}>
            Ver os produtos
          </a>
        </section>

        <section className="border-y border-[var(--regua)] bg-[var(--realce)] py-12">
          <div className="container">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--titulo)] sm:text-3xl">O nome</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed">
              Nostos é o regresso a casa, em grego. Fazemos software em que cada setor se sente em
              casa, com as suas regras e as suas palavras. Ele trata das reservas, dos prazos, das
              escalas e das contas, para que cada equipa volte ao que sabe fazer.
            </p>
          </div>
        </section>

        <section id="produtos" className="container scroll-mt-6 py-16" aria-label="Produtos">
          <div className="grid gap-5 sm:grid-cols-2">
            {ENTRADAS.map((e) => (
              <Link
                key={e.vertical}
                to={"/" + e.vertical}
                onClick={guardarPosicaoDaMarca}
                data-produto={e.vertical}
                className="group flex min-h-[19rem] flex-col rounded-[20px] bg-[var(--havia)] p-7 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tinta)] focus-visible:ring-offset-2 sm:p-9"
              >
                <LogoProduto vertical={e.vertical} escuro />
                <p className="mt-6 text-sm font-medium">{e.paraQuem}</p>
                <p className="mt-1 text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-balance">{e.linha}</p>
                <p className="mt-4 leading-relaxed">{e.faz}</p>
                <p className="mt-2 text-sm">{e.estado}</p>
                <span className="mt-auto pt-8 font-semibold underline decoration-[var(--agora)] decoration-2 underline-offset-[6px] group-hover:decoration-4">
                  Ver nostos {e.vertical}
                </span>
              </Link>
            ))}
          </div>
        </section>
        <ComoConstruimos />
      </main>

      <Rodape />
    </div>
  );
}
