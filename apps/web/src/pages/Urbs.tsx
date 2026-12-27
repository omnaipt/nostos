import {
  Bloco,
  Estado,
  Lista,
  PaginaVertical,
  botaoVivo,
  textoTopo,
  tituloTopo,
  usePageMeta,
} from "@/components/site/SiteChrome";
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
    </PaginaVertical>
  );
}
