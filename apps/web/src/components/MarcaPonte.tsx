// O logótipo: "nostos" e o produto, com o n em ponte. Ângulo à esquerda (o que havia), curva à direita (o que se faz com isso).
// A duas cores só quando o n tem 26 px ou mais de altura; abaixo disso o lado claro perde-se e "nostos" lê-se "rostos".
const ALTURA_X = 0.496; // altura do n na Host Grotesk, em relação ao tamanho da letra
const DUAS_CORES = 26;

export function MarcaPonte({ alto = 22, produto = "rest" }: { alto?: number; produto?: string }) {
  const n = alto * ALTURA_X;
  return (
    <span className="marca" style={{ fontSize: alto }} role="img" aria-label={`nostos ${produto}`}>
      <span aria-hidden="true">
        <svg viewBox="0 0 76 76" width={n} height={n}>
          {n >= DUAS_CORES ? (
            <>
              <path className="marca-havia" d="M0 76V0H39V18H20V76Z" />
              <path className="marca-agora" d="M38 0A38 38 0 0 1 76 38V76H56V36A18 18 0 0 0 38 18Z" />
            </>
          ) : (
            <path d="M0 76V0H38A38 38 0 0 1 76 38V76H56V36A18 18 0 0 0 38 18H20V76Z" />
          )}
        </svg>
        ostos {produto}
      </span>
    </span>
  );
}
