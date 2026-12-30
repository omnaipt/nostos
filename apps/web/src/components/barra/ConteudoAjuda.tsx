import type { AjudaEcra } from "@/lib/ajuda";

// O texto de ajuda de um ecrã, no painel e no guia.
export function ConteudoAjuda({ ajuda }: { ajuda: AjudaEcra }) {
  return (
    <>
      <h3>Para que serve</h3>
      <p>{ajuda.serve}</p>
      <h3>Passo a passo</h3>
      {ajuda.tarefas.map((t) => (
        <section key={t.titulo}>
          <h4>{t.titulo}</h4>
          <ol>
            {t.passos.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </section>
      ))}
      <h3>A que ter atenção</h3>
      <ul>
        {ajuda.atencao.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </>
  );
}
