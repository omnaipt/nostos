import { useEffect, useState } from "react";
import { ligaFecho } from "@/lib/barra";

// Menu em <details> nativo; o JavaScript acrescenta o Escape, o clique fora e a função para fechar ao escolher.
// O elemento guarda-se em estado, porque pode só aparecer depois: "Mais" espera por se saber o perfil.
export function useFecho() {
  const [d, ref] = useState<HTMLDetailsElement | null>(null);
  useEffect(() => {
    if (!d) return;
    return ligaFecho(
      {
        get open() {
          return d.open;
        },
        set open(v) {
          d.open = v;
        },
        contains: (n) => d.contains(n as Node),
        focar: () => d.querySelector("summary")?.focus(),
      },
      document,
    );
  }, [d]);
  return { ref, fechar: () => d?.removeAttribute("open") };
}
