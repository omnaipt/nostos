import { useLayoutEffect } from "react";

// Liga a pele "a ponte" (nostos-ponte.css) enquanto um ecrã da aplicação está aberto. O site, as reservas, o menu
// público e as folhas de impressão não chamam isto e ficam como estavam. Vai no <body> para apanhar os diálogos.
let abertos = 0;

export function usePonte() {
  useLayoutEffect(() => {
    const raiz = document.documentElement;
    abertos += 1;
    raiz.dataset.vertical = "rest";
    raiz.dataset.superficie = "site";
    document.body.dataset.ponte = "";
    return () => {
      abertos -= 1;
      if (abertos > 0) return;
      delete raiz.dataset.vertical;
      delete raiz.dataset.superficie;
      delete document.body.dataset.ponte;
    };
  }, []);
}
