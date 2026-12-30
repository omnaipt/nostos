import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";

// Caixa de pesquisa: na barra e, no telemóvel, no ecrã Pesquisa.
export function Procura({ classe = "", q, foco }: { classe?: string; q?: string; foco?: boolean }) {
  const navigate = useNavigate();
  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const texto = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    if (texto.length >= 2) navigate(`/pesquisa?q=${encodeURIComponent(texto)}`);
  }
  return (
    <form role="search" className={`nb-procura ${classe}`.trim()} onSubmit={enviar}>
      <input type="search" name="q" required minLength={2} maxLength={100} placeholder="Pesquisar" aria-label="Pesquisar" defaultValue={q} autoFocus={foco} />
    </form>
  );
}
