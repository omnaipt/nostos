// A ponte: à esquerda o registo como estava, à direita o que ele quer dizer agora. Sem registo, só o lado novo.
import type { ReactNode } from "react";

export type Havia = { origem: string; texto: string } | null;

export function Ponte({ havia, titulo, frase, sub }: { havia: Havia; titulo: ReactNode; frase: string; sub?: ReactNode }) {
  return (
    <div className="ponte">
      <div className={havia ? "ponte-lados dois" : "ponte-lados"}>
        {havia && <div className="ponte-havia"><p className="ponte-origem">{havia.origem}</p><p className="ponte-original">{havia.texto}</p></div>}
        <div className="ponte-agora">{titulo}<p className="ponte-frase">{frase}</p>{sub && <div className="ponte-sub">{sub}</div>}</div>
      </div>
    </div>
  );
}
