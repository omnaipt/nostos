import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

// Um pedido no endereço (ex.: ?nova=1, do botão "Nova reserva" da barra): cumpre-se uma vez, quando o ecrã está
// pronto, e sai do endereço, para o voltar atrás e o recarregar não o repetirem.
export function usePedido(nome: string, pronto: boolean, cumprir: (valor: string) => void) {
  const [params, setParams] = useSearchParams();
  const valor = params.get(nome);
  useEffect(() => {
    if (valor === null || !pronto) return;
    cumprir(valor);
    setParams(
      (p) => {
        const n = new URLSearchParams(p);
        n.delete(nome);
        return n;
      },
      { replace: true },
    );
    // `cumprir` muda a cada desenho; o que conta é o pedido e o ecrã estar pronto.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valor, pronto]);
}
