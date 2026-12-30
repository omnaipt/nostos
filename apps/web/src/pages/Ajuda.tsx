import { ConteudoAjuda } from "@/components/barra/ConteudoAjuda";
import { useRole } from "@/contexts/RoleContext";
import { AJUDA, ancora, ecrasDe } from "@/lib/ajuda";

// O guia: os textos de ajuda de todos os ecrãs que esta pessoa vê.
export default function Ajuda() {
  const { role } = useRole();
  const l = ecrasDe(role).map((r) => ({ id: ancora(r), ajuda: AJUDA[r] }));
  return (
    <div className="container max-w-3xl py-8">
      <header className="mb-6">
        <h1>Guia</h1>
        <p className="text-sm text-muted-foreground">Para que serve cada ecrã, como se faz e a que ter atenção. Em cada ecrã, o botão Ajuda mostra só o texto dele.</p>
      </header>
      <nav className="guia-indice" aria-label="Ecrãs do guia">
        {l.map((x) => (
          <a key={x.id} href={`#${x.id}`}>
            {x.ajuda.titulo}
          </a>
        ))}
      </nav>
      {l.map((x) => (
        <section key={x.id} id={x.id} className="guia-ecra" aria-labelledby={`${x.id}-tit`}>
          <h2 id={`${x.id}-tit`}>{x.ajuda.titulo}</h2>
          <ConteudoAjuda ajuda={x.ajuda} />
        </section>
      ))}
    </div>
  );
}
