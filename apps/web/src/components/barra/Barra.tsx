import { Link, useLocation } from "react-router-dom";
import { CasaLogo } from "@/components/CasaLogo";
import { MarcaPonte } from "@/components/MarcaPonte";
import { MenuPessoa } from "@/components/barra/MenuPessoa";
import { Menus } from "@/components/barra/Menus";
import { PainelAjuda } from "@/components/barra/PainelAjuda";
import { Procura } from "@/components/barra/Procura";
import { useAuth } from "@/contexts/AuthContext";
import { useRole } from "@/contexts/RoleContext";
import { useActiveRestaurant } from "@/hooks/use-active-restaurant";
import { homeForRole, menusDe, novaReservaDe, pesquisaDe, ROLE_LABEL, veDefinicoes } from "@/lib/roles";

// A barra comum dos produtos Nostos (sprint 09), estilos em nostos-barra.css. As duas linhas são irmãs: a primeira sai
// do ecrã ao deslizar e a segunda fica presa ao topo (no telemóvel, em baixo).
export function Barra() {
  const { user, signOut } = useAuth();
  const { data: restaurant } = useActiveRestaurant();
  const { role, isLoading } = useRole();
  const { pathname } = useLocation();
  const casa = restaurant?.name ?? "nostos";
  // Enquanto o perfil não é conhecido não se mostra nada que depois tenha de sair.
  const nova = isLoading ? null : novaReservaDe(role);
  const pesquisa = !isLoading && pesquisaDe(role).length > 0;

  return (
    <>
      <header className="nb-topo">
        <div className="nb-linha">
          <Link to={isLoading ? "/inicio" : homeForRole(role)} className="nb-marca barra-casa" aria-label={`${casa}, início`}>
            <CasaLogo name={casa} size={34} />
            <span className="barra-casa-nome">
              <b>{casa}</b>
              <MarcaPonte alto={18} />
            </span>
          </Link>
          {pesquisa ? <Procura key={pathname} /> : <span className="nb-procura" aria-hidden="true" />}
          {nova && (
            <Link className={nova.startsWith(pathname) ? "nb-criar nb-criar-aqui" : "nb-criar"} to={nova} aria-label="Nova reserva">
              <span aria-hidden="true">+</span>
              <span className="nb-criar-texto">Nova reserva</span>
            </Link>
          )}
          {pesquisa && (
            <Link className="nb-icone nb-lupa" to="/pesquisa" aria-label="Pesquisar">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m16.5 16.5 4.5 4.5" />
              </svg>
            </Link>
          )}
          <PainelAjuda />
          <MenuPessoa
            email={user?.email ?? ""}
            perfil={isLoading ? "" : ROLE_LABEL[role]}
            casa={restaurant?.name ?? ""}
            definicoes={!isLoading && veDefinicoes(role)}
            sair={() => void signOut()}
          />
        </div>
      </header>
      <Menus menus={isLoading ? [] : menusDe(role)} />
    </>
  );
}
