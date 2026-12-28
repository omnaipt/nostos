// Domínios de produção (28-12-2026): nostos.pt mostra só a marca; o Rest vive em
// rest.nostos.pt, como o Pulse e o Corps nos seus subdomínios. As duas partes saem do
// mesmo build: o vercel.json redireciona por host e isto trata da navegação dentro da
// SPA. Fora de produção (pré-visualizações, local) tudo fica no mesmo domínio.

export const MARCA = "https://nostos.pt";
export const REST = "https://rest.nostos.pt";

const HOSTS_MARCA = new Set(["nostos.pt", "www.nostos.pt"]);
const HOST_REST = "rest.nostos.pt";

// Páginas do site da marca. Tudo o resto é aplicação do Rest (incluindo /r, /m).
const PREFIXOS_SITE = ["/rest", "/urbs", "/pulse", "/corps", "/fire", "/privacidade"];

export type Lado = "marca" | "rest" | "ambos";

export function ladoDoHost(host: string): Lado {
  if (HOSTS_MARCA.has(host)) return "marca";
  if (host === HOST_REST) return "rest";
  return "ambos";
}

export function ehCaminhoDoSite(caminho: string): boolean {
  return caminho === "/" || PREFIXOS_SITE.some((p) => caminho === p || caminho.startsWith(p + "/"));
}

// Para onde mandar quem chegou ao lado errado; null se está bem onde está. Em
// rest.nostos.pt a raiz é a aplicação, por isso "/" não sai de lá.
export function destinoCorreto(host: string, caminho: string, resto = ""): string | null {
  const lado = ladoDoHost(host);
  if (lado === "marca" && !ehCaminhoDoSite(caminho)) return REST + caminho + resto;
  if (lado === "rest" && caminho !== "/" && ehCaminhoDoSite(caminho)) return MARCA + caminho + resto;
  return null;
}

function hostAtual(): string {
  return typeof window === "undefined" ? "" : window.location.host;
}

// Origem das ligações que o restaurante partilha (reservas, menu, QR, convites).
// Em produção é sempre rest.nostos.pt, mesmo que a página tenha sido aberta noutro lado.
export function origemDoRest(host = hostAtual()): string {
  return ladoDoHost(host) === "ambos" && typeof window !== "undefined" ? window.location.origin : REST;
}

// Ligação do site para a aplicação (ex.: "Entrar" em /rest).
export function ligacaoParaRest(caminho: string, host = hostAtual()): { href: string; interno: boolean } {
  return ladoDoHost(host) === "ambos" ? { href: caminho, interno: true } : { href: REST + caminho, interno: false };
}

// Ligação da aplicação ou das páginas públicas para o site da marca.
export function ligacaoParaMarca(caminho: string, host = hostAtual()): string {
  return ladoDoHost(host) === "ambos" ? caminho : MARCA + caminho;
}
