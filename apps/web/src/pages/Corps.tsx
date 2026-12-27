import {
  Bloco,
  Convite,
  Estado,
  Lista,
  PaginaVertical,
  botaoVivo,
  contacto,
  textoTopo,
  tituloTopo,
  usePageMeta,
} from "@/components/site/SiteChrome";
import { Ponte } from "@/components/site/Ponte";
import ecra from "@/assets/site/ecra-corps.png";
import ecraCobertura from "@/assets/site/ecra-corps-cobertura.png";
import ecraChecklists from "@/assets/site/ecra-corps-checklists.png";
import ecraPlaneamento from "@/assets/site/ecra-corps-planeamento.png";

// nostos.pt/corps. Tratamento por você. Textos de 01-12-2026 (por aprovar): a página passa a
// mostrar o que distingue o produto (cobrir turnos, contratar ou pagar extra, o que se fez no turno)
// e deixa ponto e escala para o fim.
// Só se afirma o que está em produção. O cliente não é nomeado.

export default function Corps() {
  usePageMeta(
    "nostos corps · cada turno com a equipa que o serviço exige",
    "O nostos corps mostra com semanas de avanço os turnos abaixo do mínimo, quem os pode cobrir e quanto custa. Do quiosque no posto ao escritório.",
    "corps",
  );

  return (
    <PaginaVertical
      vertical="corps"
      topo={
        <>
          <h1 className={tituloTopo}>
            Cada turno com a equipa que o serviço exige.
          </h1>
          <p className={textoTopo}>
            O nostos corps mostra, com semanas de avanço, os turnos que ficam abaixo do mínimo, quem os
            pode cobrir e quanto custa. Para brigadas de bombeiros, segurança, limpeza e outros serviços
            que vivem das suas equipas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contacto("corps")} className={botaoVivo}>
              Fale connosco
            </a>
          </div>
        </>
      }
    >

      <div className="mt-12">
        <Ponte
          origem="Escala de sábado, noite"
          original={"Escalados: 6\nMínimo do serviço: 7\nFalta: 1 socorrista"}
          titulo="O que o corps mostra"
          frase="Três pessoas podem cobrir"
          detalhe="Com as horas extra que cada uma já leva no ano e o descanso com que fica."
        />
        <p className="mt-3 text-sm text-[var(--texto-2)]">Exemplo com dados fictícios.</p>
      </div>

      <figure className="mt-12 lg:-mx-24 xl:-mx-40">
        <img
          src={ecraCobertura}
          alt="Lista de turnos abaixo do mínimo no nostos corps, com o que falta em cada um, o reforço disponível nesse dia e o botão Cobrir"
          width={1680}
          height={693}
          className="w-full rounded-[16px] border border-[var(--regua)]"
        />
        <figcaption className="mt-3 text-sm text-[var(--texto-2)]">
          Turnos abaixo do mínimo nas próximas semanas, com o reforço disponível em cada dia. Dados de demonstração.
        </figcaption>
      </figure>

      <Bloco titulo="Cobrir um turno">
        <p>
          Para cada turno abaixo da composição mínima, o corps mostra quem pode cobrir: quem está de
          reforço, quem pode prolongar ou antecipar e quem está de folga. Ao lado de cada nome estão
          as horas extra que a pessoa já leva no ano e o descanso com que fica. O chefe de equipa
          decide no tablet do turno e fica registado quem decidiu.
        </p>
      </Bloco>

      <Bloco titulo="Contratar ou pagar horas extra">
        <p>
          Com a escala, as ausências e os salários em vigor, o corps calcula o ponto em que deixa de
          compensar pagar horas extra e passa a compensar contratar. A conta inclui os encargos, um
          teto de horas extra por pessoa e o custo de um turno que fica por cobrir.
        </p>
        <figure className="mt-6 lg:-mx-24 xl:-mx-40">
        <img
          src={ecraPlaneamento}
          alt="Quatro indicadores do ano no nostos corps: horas que o serviço pede, horas escaladas em turno normal, horas extra planeadas e margem com o reforço"
          width={1700}
          height={227}
          loading="lazy"
          className="w-full rounded-[16px] border border-[var(--regua)]"
        />
        <figcaption className="mt-3 text-sm text-[var(--texto-2)]">
          Balanço de horas do ano: o que o serviço pede, o que a escala dá e a margem. Dados de demonstração.
        </figcaption>
      </figure>
      </Bloco>

      <Bloco titulo="O que se fez no turno">
        <p>
          Verificações das viaturas e do equipamento por turno, por semana e por mês, assinadas com
          PIN. Rendição, ocorrências e relatório de turno. Quem coordena vê, por dia e por turno, o
          que foi feito, o que ficou por fazer e o que não está conforme.
        </p>
        <figure className="mt-6 lg:-mx-24 xl:-mx-40">
        <img
          src={ecraChecklists}
          alt="Controlo das verificações de entrada de turno no nostos corps, por dia, turno e viatura, com quem assinou e a que horas"
          width={1708}
          height={893}
          loading="lazy"
          className="w-full rounded-[16px] border border-[var(--regua)]"
        />
        <figcaption className="mt-3 text-sm text-[var(--texto-2)]">
          Verificações de entrada de turno por viatura, com quem assinou e a que horas. Dados de demonstração.
        </figcaption>
      </figure>
      </Bloco>

      <Bloco titulo="Horas prontas para os salários">
        <p>
          Mapa mensal por pessoa com horas normais, de noite, em feriado e extra, com os valores
          fixos separados dos variáveis, pronto para quem processa os salários.
        </p>
      </Bloco>

      <Bloco titulo="Também em produção">
        <Lista
          itens={[
            "Marcação com cartão no quiosque, com o código QR do quiosque ou no telemóvel, no local",
            "Aviso quando alguém não entra ao início do turno",
            "App de cada pessoa: escala, trocas, férias, justificações, documentos e mensagens",
            "Equipamentos, viaturas e quilómetros, fardamento e equipamento de proteção",
            "Qualificações com validade e aviso antes de caducarem",
            "Português e espanhol, regras por posto e registo de quem fez o quê",
          ]}
        />
        <figure className="mt-6 lg:-mx-24 xl:-mx-40">
        <img
          src={ecra}
          alt="Escala semanal de uma brigada no nostos corps, com os turnos de manhã, tarde e noite de cada equipa"
          width={1050}
          height={758}
          loading="lazy"
          className="w-full rounded-[16px] border border-[var(--regua)]"
        />
        <figcaption className="mt-3 text-sm text-[var(--texto-2)]">
          Escala semanal de uma brigada, com dados de demonstração.
        </figcaption>
      </figure>
      </Bloco>

      <Bloco titulo="A seguir">
        <p>
          Portal de consulta para o cliente e gestão de manutenções de equipamentos.
        </p>
      </Bloco>

      <Bloco titulo="Estado">
        <p>
          <Estado>Em operação numa brigada industrial em Portugal</Estado>
        </p>
      </Bloco>
      <Convite
        vertical="corps"
        titulo="Quantos turnos ficaram por cobrir no mês passado?"
        texto="Diga-nos quantas pessoas tem e como faz a escala hoje. Mostramos-lhe o corps com uma equipa parecida com a sua."
      />
    </PaginaVertical>
  );
}
