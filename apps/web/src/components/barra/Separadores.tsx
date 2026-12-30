import { Link, useLocation } from "react-router-dom";
import { useRole } from "@/contexts/RoleContext";
import { separadorAtivo, separadoresDe } from "@/lib/roles";

// A linha de separadores comum aos produtos Nostos.
export function LinhaSeparadores({ nome, itens, ativo }: { nome: string; itens: { href: string; rotulo: string }[]; ativo: string | null }) {
  if (itens.length < 2) return null;
  return (
    <nav className="separadores" aria-label={nome}>
      {itens.map((i) => (
        <Link key={i.href} to={i.href} aria-current={i.href === ativo ? "page" : undefined}>
          {i.rotulo}
        </Link>
      ))}
    </nav>
  );
}

// Os do menu do ecrã aberto, só com o que a pessoa pode ver.
export function Separadores({ nome }: { nome: string }) {
  const { role } = useRole();
  const { pathname } = useLocation();
  const l = separadoresDe(role, pathname);
  return <LinhaSeparadores nome={nome} itens={l.map((s) => ({ href: s.rota, rotulo: s.rotulo }))} ativo={separadorAtivo(l, pathname)} />;
}
