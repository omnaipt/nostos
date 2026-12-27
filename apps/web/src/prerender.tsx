// HTML estático das páginas públicas da marca, gerado depois do build por
// scripts/prerender.mjs. Serve quem lê sem JavaScript (pré-visualizações de
// ligações, motores de busca). Não inclui nada da aplicação.
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { metaAtual } from "@/components/site/SiteChrome";
import Corps from "@/pages/Corps";
import Landing from "@/pages/Landing";
import Marca from "@/pages/Marca";
import Privacidade from "@/pages/Privacidade";
import Pulse from "@/pages/Pulse";
import Urbs from "@/pages/Urbs";

const PAGINAS = [
  { caminho: "/", nome: "nostos", Pagina: Marca },
  { caminho: "/rest", nome: "rest", Pagina: Landing },
  { caminho: "/urbs", nome: "urbs", Pagina: Urbs },
  { caminho: "/privacidade", nome: "privacidade", Pagina: Privacidade },
  { caminho: "/pulse", nome: "pulse", Pagina: Pulse },
  ...(__NOSTOS_CORPS__ ? [{ caminho: "/corps", nome: "corps", Pagina: Corps }] : []),
];

export function gerar() {
  return PAGINAS.map(({ caminho, nome, Pagina }) => {
    const html = renderToStaticMarkup(
      <StaticRouter location={caminho}>
        <Pagina />
      </StaticRouter>,
    );
    return { caminho, nome, html, ...metaAtual };
  });
}
