import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { ConteudoAjuda } from "@/components/barra/ConteudoAjuda";
import { ajudaDoEcra } from "@/lib/ajuda";
import { focoPreso } from "@/lib/barra";

// Botão Ajuda e o seu painel. O <dialog> modal trata do Escape e deixa o resto da página inerte.
export function PainelAjuda() {
  const { pathname } = useLocation();
  const painel = useRef<HTMLDialogElement>(null);
  const botao = useRef<HTMLAnchorElement>(null);
  const ajuda = ajudaDoEcra(pathname);
  const fechar = () => painel.current?.close();

  useEffect(() => {
    painel.current?.close();
  }, [pathname]);

  function abrir(e: MouseEvent) {
    // Abrir noutro separador continua a abrir o guia.
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !painel.current?.showModal) return;
    e.preventDefault();
    painel.current.showModal();
  }

  function tecla(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key !== "Tab") return;
    const focaveis = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("a[href], button"));
    const destino = focoPreso(focaveis, document.activeElement as HTMLElement | null, e.shiftKey);
    if (!destino) return;
    e.preventDefault();
    destino.focus();
  }

  return (
    <>
      <Link ref={botao} className="nb-icone nb-ajuda-botao" to="/ajuda" aria-haspopup="dialog" onClick={abrir}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9.3 9.4a2.8 2.8 0 1 1 4 2.5c-.9.5-1.3 1-1.3 2M12 17v.1" />
        </svg>
        <span className="nb-ajuda-palavra">Ajuda</span>
      </Link>
      <dialog
        ref={painel}
        className="nb-ajuda"
        aria-labelledby="nb-ajuda-titulo"
        onKeyDown={tecla}
        onClose={() => botao.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) fechar();
        }}
      >
        <div className="nb-ajuda-dentro">
          <div className="nb-ajuda-topo">
            <h2 id="nb-ajuda-titulo">{ajuda ? `Ajuda: ${ajuda.titulo}` : "Ajuda"}</h2>
            <button type="button" className="nb-icone" onClick={fechar} aria-label="Fechar a ajuda">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          {ajuda ? <ConteudoAjuda ajuda={ajuda} /> : <p>Este ecrã não tem uma ajuda própria. O guia explica os menus, um a um.</p>}
          <Link className="nb-guia" to="/ajuda" onClick={fechar}>
            Abrir o guia completo
          </Link>
        </div>
      </dialog>
    </>
  );
}
