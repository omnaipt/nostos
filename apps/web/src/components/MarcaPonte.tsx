// O logótipo: "nostos" e o produto, com o n em ponte. Ângulo à esquerda (o que havia), curva à direita (o que se faz com isso).
// Pequeno, em fundo claro, a curva usa um tom médio: a cor viva perde-se e "nostos" lê-se "rostos".
const ALTURA_X = 0.496; // altura do n na Host Grotesk, em relação ao tamanho da letra
const COR_VIVA = 26; // px de altura do n

export function MarcaPonte({ alto = 22, produto = "rest" }: { alto?: number; produto?: string }) {
  const n = alto * ALTURA_X;
  return (
    <span className="marca" style={{ fontSize: alto }} role="img" aria-label={`nostos ${produto}`}>
      <span aria-hidden="true">
        <svg viewBox="0 0 76 76" width={n} height={n}>
          <path className="marca-havia" d="M0 76V0H39V18H20V76Z" />
          <path className={n >= COR_VIVA ? "marca-agora" : "marca-media"} d="M38 0A38 38 0 0 1 76 38V76H56V36A18 18 0 0 0 38 18Z" />
        </svg>
        ostos {produto}
      </span>
    </span>
  );
}
