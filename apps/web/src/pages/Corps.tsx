import {
  Bloco,
  CONTACTO,
  Estado,
  Lista,
  PaginaVertical,
  botaoPrincipal,
  usePageMeta,
} from "@/components/site/SiteChrome";
import ecra from "@/assets/site/ecra-corps.png";

// nostos.pt/corps. Tratamento por você. Textos de 01-12-2026 (por aprovar): a página passa a
// mostrar o que distingue o produto (cobrir turnos, contratar ou pagar extra, o que se fez no turno)
// e deixa ponto e escala para o fim.
// Só se afirma o que está em produção. O cliente não é nomeado.

export default function Corps() {
  usePageMeta(
    "nostos corps · cada turno com a equipa que o serviço exige",
    "O nostos corps mostra com semanas de avanço os turnos abaixo do mínimo, quem os pode cobrir e quanto custa. Do quiosque no posto ao escritório.",
  );

  return (
    <PaginaVertical vertical="corps">
      <h1 className="text-4xl font-semibold leading-[1.1] tracking-[-0.015em] text-[var(--titulo)] sm:text-5xl">
        Cada turno com a equipa que o serviço exige.
      </h1>
      <p className="mt-6 text-lg leading-relaxed">
        O nostos corps mostra, com semanas de avanço, os turnos que ficam abaixo do mínimo, quem os
        pode cobrir e quanto custa. Para brigadas de bombeiros, segurança, limpeza e outros serviços
        que vivem das suas equipas.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={CONTACTO} className={botaoPrincipal}>
          Fale connosco
        </a>
      </div>

      <figure className="mt-12">
        <img
          src={ecra}
          alt="Escala semanal de uma brigada no nostos corps, com os turnos de manhã, tarde e noite de cada equipa"
          width={1050}
          height={758}
          className="w-full rounded-[10px] border border-[var(--regua)] shadow-[0_1px_3px_rgba(22,64,60,.06),0_4px_14px_rgba(22,64,60,.08)]"
        />
        <figcaption className="mt-3 text-sm text-[var(--texto-2)]">
          Escala semanal de uma brigada, com dados de demonstração.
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
      </Bloco>

      <Bloco titulo="O que se fez no turno">
        <p>
          Verificações das viaturas e do equipamento por turno, por semana e por mês, assinadas com
          PIN. Rendição, ocorrências e relatório de turno. Quem coordena vê, por dia e por turno, o
          que foi feito, o que ficou por fazer e o que não está conforme.
        </p>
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
    </PaginaVertical>
  );
}
