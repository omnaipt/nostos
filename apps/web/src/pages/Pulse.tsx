import {
  Bloco,
  Convite,
  Estado,
  PaginaVertical,
  Perguntas,
  botaoVivo,
  contacto,
  textoTopo,
  tituloTopo,
  usePageMeta,
} from "@/components/site/SiteChrome";
import { Ponte } from "@/components/site/Ponte";

// nostos.pt/pulse: página curta. Tratamento por você. Textos revistos a 15-11-2026 (CRM configurado por cliente), por aprovar.

export default function Pulse() {
  usePageMeta(
    "nostos pulse · o CRM montado à volta da forma como a sua empresa vende",
    "O nostos pulse parte de uma base comum e ganha os módulos que o seu negócio pede. Em uso na OMNAI e em teste num cliente em Portugal.",
    "pulse",
  );

  return (
    <PaginaVertical
      vertical="pulse"
      topo={
        <>
          <h1 className={tituloTopo}>
            O CRM montado à volta da forma como a sua empresa vende.
          </h1>
          <p className={textoTopo}>
            O nostos pulse é um CRM configurado para cada cliente. Parte de uma base comum e ganha os
            módulos de que a sua equipa precisa para vender mais depressa e decidir com melhores dados.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contacto("pulse")} className={botaoVivo}>
              Fale connosco
            </a>
          </div>
        </>
      }
    >

      <figure className="mt-12">
        <Ponte
          origem="Mapa de comissões, linha 214"
          original={"Adesão móvel empresa\nPrevisto   120,00 €\nPago        72,00 €"}
          titulo="O que o pulse preparou"
          frase="Faltam 48,00 €"
          detalhe="Linha emparelhada com o ficheiro do dealer. A diferença fica pronta para contestação."
        />
        <figcaption className="mt-3 text-sm text-[var(--texto-2)]">Exemplo com dados fictícios.</figcaption>
      </figure>

      <Perguntas
        titulo="Perguntas que uma equipa comercial faz todas as semanas"
        itens={[
          ["Quanto vale o que temos em aberto?", "O pulse soma as oportunidades por fase, da primeira conversa à adjudicação."],
          ["Que contratos acabam a seguir?", "Os contratos ficam ao lado do cliente, com os que estão para renovar em destaque."],
          ["Quem serve hoje este cliente?", "A concorrência fica registada por cliente, com o valor anual de cada operador."],
          ["Onde estão os nossos clientes?", "Clientes e oportunidades num mapa, para preparar visitas e ver zonas por trabalhar."],
        ]}
      />

      <Bloco titulo="Como se monta o seu">
        <p>
          Começamos pela forma como a sua equipa vende: as fases, os documentos e as palavras que já
          usa. A partir daí escolhemos os módulos e deixamos de fora o que não interessa. Quem vende
          por concurso não precisa do mesmo ecrã que quem vende por telefone.
        </p>
      </Bloco>

      <Bloco titulo="Em desenvolvimento, o pacote para agentes de telecomunicações">
        <p>
          Com a JMSoares, agente MEO Empresas, o pulse cruza todos os meses o mapa de comissões com
          o ficheiro do dealer, emparelha linha a linha e deixa as diferenças prontas para contestação. A seguir entram o parque de clientes e as
          leads.
        </p>
      </Bloco>

      <Bloco titulo="Estado">
        <p>
          <Estado>Em uso na OMNAI e em teste num cliente em Portugal</Estado>
        </p>
        <p className="mt-3">Fazemos poucos arranques por ano e acompanhamos cada um.</p>
      </Bloco>
      <Convite
        vertical="pulse"
        titulo="Como é que a sua equipa vende hoje?"
        texto="Conte-nos em duas frases, mesmo que a resposta seja uma folha de cálculo partilhada. Dizemos-lhe o que o pulse faria com ela."
      />
    </PaginaVertical>
  );
}
