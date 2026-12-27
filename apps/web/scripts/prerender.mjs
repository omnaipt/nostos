// Depois de `vite build`: escreve dist/<produto>/index.html com o conteúdo e os
// metadados de cada página pública. A raiz (dist/index.html) é também a página de
// recurso da aplicação, por isso leva o conteúdo só em <noscript> e não leva
// imagem de partilha. Se algo falhar, o build da aplicação segue sem isto.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { build } from "vite";

const SITE = "https://nostos.pt";
const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

try {
  await build({ logLevel: "warn", build: { ssr: "src/prerender.tsx", outDir: "dist-prerender", emptyOutDir: true } });
  const { gerar } = await import(pathToFileURL(path.resolve("dist-prerender/prerender.js")).href);
  const base = readFileSync("dist/index.html", "utf8");
  for (const p of gerar()) {
    const raiz = p.caminho === "/";
    const metas = [
      `<meta property="og:site_name" content="nostos" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:locale" content="pt_PT" />`,
      `<meta property="og:title" content="${esc(p.titulo)}" />`,
      `<meta property="og:description" content="${esc(p.descricao)}" />`,
      ...(raiz
        ? []
        : [
            `<link rel="canonical" href="${SITE}${p.caminho}" />`,
            `<meta property="og:url" content="${SITE}${p.caminho}" />`,
            ...(existsSync(`dist/brand/site/partilha-${p.nome}.png`)
              ? [
                  `<meta property="og:image" content="${SITE}/brand/site/partilha-${p.nome}.png" />`,
                  `<meta property="og:image:width" content="1200" />`,
                  `<meta property="og:image:height" content="630" />`,
                  `<meta name="twitter:card" content="summary_large_image" />`,
                ]
              : []),
          ]),
    ].join("\n    ");
    let html = base
      .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(p.titulo)}</title>`)
      .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, (_, a, b) => a + esc(p.descricao) + b)
      .replace("</head>", () => `  ${metas}\n  </head>`);
    if (!raiz) html = html.replace('href="/favicon.svg"', `href="/brand/site/icone-${existsSync(`dist/brand/site/icone-${p.nome}.svg`) ? p.nome : "nostos"}.svg"`);
    html = html.replace('<div id="root"></div>', () =>
      raiz ? `<noscript>${p.html}</noscript>\n    <div id="root"></div>` : `<div id="root">${p.html}</div>`,
    );
    const destino = raiz ? "dist/index.html" : `dist${p.caminho}/index.html`;
    mkdirSync(path.dirname(destino), { recursive: true });
    writeFileSync(destino, html);
    console.log("HTML estático:", destino);
  }
} catch (erro) {
  console.warn("HTML estático não gerado; a aplicação segue normalmente.", erro);
} finally {
  rmSync("dist-prerender", { recursive: true, force: true });
}
