// Dois endereços, a mesma aplicação (02-12-2026, David): nostos.pt é o site da
// marca e rest.nostos.pt é a entrada do Rest, como corps., urbs. e pulse.
// As páginas públicas dos restaurantes (/r/ e /m/) ficam em nostos.pt, porque
// estão em códigos QR e ligações já distribuídas.
// Noutros endereços (localhost, pré-visualizações) tudo funciona junto, sem saltos.

export const HOST_SITE = "nostos.pt";
export const HOST_APP = "rest.nostos.pt";
export const ORIGEM_SITE = `https://${HOST_SITE}`;
export const ORIGEM_APP = `https://${HOST_APP}`;

const SITE = ["/", "/rest", "/urbs", "/pulse", "/corps", "/fire", "/index"];

export function eSite(hostname: string): boolean {
  return hostname === HOST_SITE || hostname === `www.${HOST_SITE}`;
}

export function eApp(hostname: string): boolean {
  return hostname === HOST_APP;
}

function publico(pathname: string): boolean {
  return pathname.startsWith("/r/") || pathname.startsWith("/m/");
}

// Endereço completo para onde o pedido deve saltar, ou null se já está no sítio certo.
export function destinoPorHost(
  hostname: string,
  pathname: string,
  search = "",
  hash = "",
): string | null {
  const resto = pathname + search + hash;
  if (eSite(hostname)) {
    // Reposição de palavra-passe que o Supabase devolveu à raiz do site.
    if (pathname === "/" && hash.includes("type=recovery")) {
      return `${ORIGEM_APP}/repor-password${hash}`;
    }
    if (SITE.includes(pathname) || publico(pathname)) return null;
    return ORIGEM_APP + resto;
  }
  if (eApp(hostname)) {
    // A raiz da aplicação é tratada pelo router (segue para /inicio).
    if (pathname === "/") return null;
    if (SITE.includes(pathname)) return ORIGEM_SITE + resto;
  }
  return null;
}

const HOSTNAME = typeof window === "undefined" ? "" : window.location.hostname;
export const NO_SITE = eSite(HOSTNAME);
export const NA_APP = eApp(HOSTNAME);

// Origem das ligações públicas (reservas, ementa, QR): sempre o site, mesmo
// quando o painel está aberto em rest.nostos.pt.
export function origemPublica(): string {
  return NA_APP ? ORIGEM_SITE : window.location.origin;
}
