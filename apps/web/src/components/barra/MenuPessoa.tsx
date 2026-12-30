import { Link } from "react-router-dom";
import { useFecho } from "@/hooks/use-fecho";

export function MenuPessoa({ email, perfil, casa, definicoes, sair }: { email: string; perfil: string; casa: string; definicoes: boolean; sair: () => void }) {
  const { ref, fechar } = useFecho();
  const nome = email.split("@")[0] || "Conta";
  return (
    <details className="nb-pessoa" ref={ref}>
      <summary aria-label={`Menu de ${email || "a minha conta"}`}>
        <span className="nb-avatar" aria-hidden="true">
          {nome[0].toUpperCase()}
        </span>
        <span className="nb-pessoa-nome" aria-hidden="true">
          {nome}
        </span>
      </summary>
      <div className="nb-lista">
        <p>
          <b>{email}</b>
          <span>{[perfil, casa].filter(Boolean).join(", ")}</span>
        </p>
        <ul>
          <li>
            <Link to="/conta" onClick={fechar}>
              A minha conta
            </Link>
          </li>
          {definicoes && (
            <li>
              <Link to="/definicoes" onClick={fechar}>
                Definições
              </Link>
            </li>
          )}
          <li>
            <button type="button" onClick={sair}>
              Sair
            </button>
          </li>
        </ul>
      </div>
    </details>
  );
}
