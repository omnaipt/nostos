import { Link, useLocation } from "react-router-dom";
import { useFecho } from "@/hooks/use-fecho";
import { MENUS_EM_BAIXO } from "@/lib/barra";
import { menuAtivo, type Menu } from "@/lib/roles";

// Ícones da barra de baixo, só no telemóvel (o CSS esconde-os no computador).
const ICONES: Record<string, string> = {
  "/inicio": "M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19",
  "/disponibilidade": "M4 6h16v14H4ZM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4",
  "/balcao": "M3 11h18v3H3ZM5 14v6M19 14v6M8 11a4 4 0 0 1 8 0M12 5v2",
  "/clientes": "M9 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.8",
  "/ementa": "M7 3v7a2 2 0 0 0 4 0V3M9 12v9M17 3c-2 1-3 4-3 7v3h3V3ZM17 13v8",
  "/despensa": "M4 8h16v12H4ZM3 4h18v4H3ZM10 12h4",
  "/haccp": "M12 3l8 3v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6ZM9 12l2 2 4-4",
  "/margens": "M4 20V10M10 20V4M16 20v-7M21 20H3",
  mais: "M4 7h16M4 12h16M4 17h16",
};
const Icone = ({ de }: { de: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={ICONES[de]} />
  </svg>
);

// Segunda linha da barra no computador, barra de baixo no telemóvel. Os menus que não cabem em baixo existem duas vezes
// no HTML (na linha e dentro de "Mais"); o CSS mostra só um deles.
export function Menus({ menus }: { menus: Menu[] }) {
  const { ref, fechar } = useFecho();
  const ativo = menuAtivo(useLocation().pathname);
  const resto = menus.slice(MENUS_EM_BAIXO);
  const item = (m: Menu, classe?: string) => (
    <Link key={m.rota} to={m.rota} className={classe} onClick={fechar} aria-current={m.rota === ativo ? "page" : undefined}>
      <Icone de={m.rota} />
      {m.rotulo}
    </Link>
  );
  return (
    <nav className="nb-menus" aria-label="Menu principal">
      <div className="nb-menus-dentro">
        {menus.map((m, i) => item(m, i < MENUS_EM_BAIXO ? undefined : "nb-resto"))}
        {resto.length > 0 && (
          <details className="nb-mais" ref={ref}>
            <summary className={resto.some((m) => m.rota === ativo) ? "nb-ativo" : undefined}>
              <Icone de="mais" />
              Mais
            </summary>
            <div className="nb-lista">
              <ul>
                {resto.map((m) => (
                  <li key={m.rota}>{item(m)}</li>
                ))}
              </ul>
            </div>
          </details>
        )}
      </div>
    </nav>
  );
}
