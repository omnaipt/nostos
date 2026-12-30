import { Link, useSearchParams } from "react-router-dom";
import { Procura } from "@/components/barra/Procura";
import { Skeleton } from "@/components/ui/skeleton";
import { useRole } from "@/contexts/RoleContext";
import { usePesquisa } from "@/hooks/use-pesquisa";
import { pesquisaDe, type Pesquisavel } from "@/lib/roles";

const TITULO: Record<Pesquisavel, string> = { clientes: "Clientes", reservas: "Próximas reservas", pratos: "Pratos", ingredientes: "Ingredientes" };
const PALAVRA: Record<Pesquisavel, string> = { clientes: "clientes", reservas: "próximas reservas", pratos: "pratos", ingredientes: "ingredientes" };

// A pesquisa da barra (sprint 09). Procura só no que a pessoa pode abrir.
export default function Pesquisa() {
  const [params] = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  const { role } = useRole();
  const onde = pesquisaDe(role);
  const { curta, aLer, falhou, grupos } = usePesquisa(q, onde);
  const lista = new Intl.ListFormat("pt-PT").format(onde.map((p) => PALAVRA[p]));

  return (
    <div className="container max-w-2xl py-8">
      <header className="mb-6">
        <h1>Pesquisa</h1>
        <p className="text-sm text-muted-foreground">{curta ? `Procura em ${lista}. Escreve pelo menos duas letras.` : `Resultados para “${q}”.`}</p>
      </header>
      <Procura key={q} classe="nb-so-movel" q={q} foco={!q} />
      {falhou && (
        <p role="alert" className="mb-6">
          Não foi possível pesquisar em tudo. Podem faltar resultados: tenta de novo dentro de instantes.
        </p>
      )}
      {!curta && aLer && (
        <div className="space-y-2" role="status" aria-label="A pesquisar">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
      )}
      {!curta && !aLer && !falhou && grupos.length === 0 && (
        <p>
          Nada encontrado em {lista}. Experimenta só uma parte do nome{onde.includes("clientes") ? " ou o telefone" : ""}.
        </p>
      )}
      {!curta &&
        !aLer &&
        grupos.map((g) => (
          <section key={g.que} className="mb-6" aria-labelledby={`p-${g.que}`}>
            <h2 id={`p-${g.que}`} className="mb-2 text-lg font-bold">
              {TITULO[g.que]}
            </h2>
            <ul className="barra-resultados">
              {g.itens.map((i) => (
                <li key={i.id}>
                  <Link to={i.href}>
                    <b>{i.nome}</b>
                    <span>{i.detalhe}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {g.haMais && <p className="mt-2 text-sm text-muted-foreground">Há mais. Escreve mais letras para encurtar a lista.</p>}
          </section>
        ))}
    </div>
  );
}
