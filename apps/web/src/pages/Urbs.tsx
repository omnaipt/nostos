import {
  Bloco,
  Convite,
  Estado,
  Lista,
  PaginaVertical,
  Perguntas,
  botaoVivo,
  textoTopo,
  tituloTopo,
  usePageMeta,
} from "@/components/site/SiteChrome";
import { Ponte } from "@/components/site/Ponte";
import ecraUrbs from "@/assets/site/ecra-urbs.png";

// nostos.pt/urbs: página curta, do tamanho do que já se pode afirmar.
// Tratamento por você. Textos aprovados a 13-11-2026.

// Endereço atual da aplicação (ainda sem domínio próprio).
const APP = "https://nostos-urbs.vercel.app";

export default function Urbs() {
  usePageMeta(
    "nostos urbs · os processos de licenciamento do seu atelier",
    "O nostos urbs acompanha cada processo urbanístico: fases, prazos, pedidos da câmara e elementos instrutórios. Em teste com gabinetes de arquitetura.",
    "urbs",
  );

  return (
    <PaginaVertical
      vertical="urbs"
      entrar={{ href: APP + "/entrar" }}
      topo={
        <>
          <h1 className={tituloTopo}>
            Os processos de licenciamento do seu atelier, num só sítio.
          </h1>
          <p className={textoTopo}>
            O nostos urbs acompanha cada processo urbanístico: fases, prazos, pedidos da câmara e
            elementos instrutórios. Verifica o projeto contra as regras do concelho antes de submeter. O
            atelier confirma e assina.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={APP + "/registo"} className={botaoVivo}>
              Registar o meu gabinete
            </a>
          </div>
        </>
      }
    >

      <div className="mt-12">
        <Ponte
          origem="Email da câmara, 4 de janeiro"
          original={"Pedido de aperfeiçoamento.\nFalta o termo de responsabilidade.\nPrazo: 10 dias úteis."}
          titulo="O que o urbs regista"
          frase="Responder até 18 de janeiro"
          detalhe="O pedido fica no processo certo, com o prazo contado e quem tem de agir."
        />
        <p className="mt-3 text-sm text-[var(--texto-2)]">Exemplo com dados fictícios.</p>
      </div>

      <Perguntas
        titulo="O que um atelier precisa de saber à segunda-feira"
        itens={[
          ["Que prazo acaba primeiro?", "A carteira mostra o prazo mais próximo de cada processo e os que terminam em três dias."],
          ["De quem estamos à espera?", "Cada processo diz se está do lado do gabinete ou da câmara."],
          ["O que ficou esquecido?", "Os processos sem movimento há mais de 30 dias aparecem à parte."],
          ["Está tudo pronto para submeter?", "O projeto é verificado contra as regras do concelho e os elementos instrutórios. O atelier confirma e assina."],
        ]}
      />

      <figure className="mt-12">
        <img
          src={ecraUrbs}
          alt="Carteira de processos de um gabinete no nostos urbs, com fase, quem tem a bola e o prazo mais próximo de cada um"
          width={1070}
          height={740}
          className="w-full rounded-[16px] border border-[var(--regua)]"
        />
        <figcaption className="mt-3 text-sm text-[var(--texto-2)]">Carteira de processos, com dados de demonstração.</figcaption>
      </figure>

      <Bloco titulo="O que faz hoje">
        <Lista
          itens={[
            "Quadro de todos os processos em curso, com o próximo prazo de cada um",
            "Verificação do projeto contra as regras municipais carregadas",
            "Importação dos processos a partir de uma folha de cálculo",
          ]}
        />
      </Bloco>

      <Bloco titulo="Concelhos">
        <p>
          Sintra e Mafra carregados. Torres Vedras, Sobral de Monte Agraço, Arruda dos Vinhos,
          Alenquer e Loures em carregamento.
        </p>
      </Bloco>

      <Bloco titulo="Estado e preço">
        <p>
          <Estado>Em teste com gabinetes de arquitetura</Estado>
        </p>
        <p className="mt-3">No máximo 100 € por mês, sem limite de processos.</p>
      </Bloco>
      <Convite
        vertical="urbs"
        titulo="Quantos processos tem em curso?"
        texto="Se estão numa folha de cálculo, é por aí que começamos: o urbs importa-a e devolve-lhe os prazos."
      />
    </PaginaVertical>
  );
}
