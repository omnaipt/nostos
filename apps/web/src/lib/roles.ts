// Perfis de utilizador CURADOS (spec Roles_Balcao_Takeaway 29-07): 4 roles em
// vez de matriz de permissões à la carte (falsa flexibilidade + bugs de RLS).
// O gating por área na nav/rotas é FRONTEND por decisão registada na spec —
// não é segurança criptográfica; para empregados do próprio restaurante é
// risco aceitável no v1. A RLS endurece só o crítico (identidade/equipa),
// isso é do Marco (fase A). Contrato congelado: os slugs abaixo.

export type MemberRole = "owner" | "gestor" | "balcao" | "cozinha" | "consultor";
export const MEMBER_ROLES: MemberRole[] = ["owner", "gestor", "balcao", "cozinha", "consultor"];

export const ROLE_LABEL: Record<MemberRole, string> = {
  owner: "Dono",
  gestor: "Gestor",
  balcao: "Balcão",
  cozinha: "Cozinha",
  consultor: "Consultor",
};

export const ROLE_HINT: Record<MemberRole, string> = {
  owner: "Tudo, incluindo equipa e identidade da casa.",
  gestor: "Tudo operacional; não gere equipa nem identidade.",
  balcao: "Reservas de todos os canais, clientes e take-away.",
  cozinha: "Fichas técnicas, despensa, entradas e inventário.",
  consultor:
    "Só o módulo HACCP, em leitura, mais a verificação de eficácia de não conformidades.",
};

// Início da aplicação. Era "/" até 27-12-2026; a raiz passou a ser só a página da marca.
export const INICIO = "/inicio";

export interface Separador {
  rota: string;
  rotulo: string;
}
export interface Menu extends Separador {
  separadores: Separador[];
}

const s = (rota: string, rotulo: string): Separador => ({ rota, rotulo });
const m = (rota: string, rotulo: string, ...separadores: Separador[]): Menu => ({ rota, rotulo, separadores });

// Os menus do backoffice, por ordem (sprint 09). Cada perfil vê os que tem em ALLOWED.
const MENUS: Menu[] = [
  m(INICIO, "Hoje"),
  m("/disponibilidade", "Reservas"),
  m("/balcao", "Balcão"),
  m("/clientes", "Clientes"),
  m("/ementa", "Ementa"),
  m("/despensa", "Despensa", s("/despensa", "Despensa"), s("/entradas", "Entradas"), s("/inventario", "Inventário")),
  m("/haccp", "HACCP", s("/haccp", "Hoje"), s("/haccp/recepcao", "Receção"), s("/haccp/nc", "Não conformidades"), s("/haccp/pontos", "Pontos"), s("/haccp/fornecedores", "Fornecedores")),
  m("/margens", "Resultados", s("/margens", "Margens"), s("/estatisticas", "Estatísticas"), s("/fecho-dia", "Fecho do dia")),
];

const DEFINICOES = "/definicoes";
// O que é de cada pessoa e não de um perfil: a sua conta e a ajuda.
const DE_TODOS = ["/conta", "/ajuda"];

// Prefixos de rota permitidos por role (spec §1 + prompt B.2). owner e gestor
// partilham o conjunto de ROTAS; a diferença (equipa/identidade) é gating de
// CARTÃO dentro de /definicoes, não de rota.
const TUDO = [INICIO, "/disponibilidade", "/balcao", "/ementa", "/margens", "/estatisticas", "/despensa", "/entradas", "/inventario", "/haccp", "/fecho-dia", "/clientes", DEFINICOES];
const ALLOWED: Record<MemberRole, string[]> = {
  owner: TUDO,
  gestor: TUDO,
  balcao: ["/balcao", "/clientes", "/haccp"],
  cozinha: ["/ementa", "/despensa", "/entradas", "/inventario", "/haccp"],
  // Consultor: leitura externa do HACCP e nada mais (contrato §1).
  consultor: ["/haccp"],
};

// Sub-rotas do HACCP que são inteiramente de ESCRITA (registo de temperaturas,
// recepção de mercadoria). O consultor lê o módulo mas não escreve, por isso
// não pode alcançá-las nem por URL directo (o resto de /haccp/* mantém-se).
export const WRITE_ONLY_HACCP = ["/haccp/registar", "/haccp/recepcao"];

// Quem gere a despensa (fichas, despensa, entradas, inventário): owner, gestor
// e cozinha. Critério usado para acções como "Criar ingrediente" nas entradas
// (item 4 do sprint 06). É o mesmo conjunto que alcança /despensa e /entradas.
export function canManagePantry(role: MemberRole): boolean {
  return role === "owner" || role === "gestor" || role === "cozinha";
}

export function menusDe(role: MemberRole): Menu[] {
  return MENUS.filter((x) => canAccess(role, x.rota)).map((x) => ({
    ...x,
    separadores: x.separadores.filter((y) => canAccess(role, y.rota)),
  }));
}

const dentro = (pathname: string, p: string) => pathname === p || pathname.startsWith(p + "/");

// O menu a que pertence um caminho: o próprio ou um dos seus separadores. Definições, conta e pesquisa não acendem nenhum.
export function menuAtivo(pathname: string): string | null {
  return MENUS.find((x) => [x, ...x.separadores].some((y) => dentro(pathname, y.rota)))?.rota ?? null;
}

// Os separadores do menu de um ecrã. Um sozinho não se mostra.
export function separadoresDe(role: MemberRole, pathname: string): Separador[] {
  const ativo = menuAtivo(pathname);
  const l = menusDe(role).find((x) => x.rota === ativo)?.separadores ?? [];
  return l.length > 1 ? l : [];
}

// O separador aberto: o de caminho mais longo, para /haccp/nc não acender também /haccp.
export function separadorAtivo(l: Separador[], pathname: string): string | null {
  return l.filter((x) => dentro(pathname, x.rota)).sort((a, b) => b.rota.length - a.rota.length)[0]?.rota ?? null;
}

export const veDefinicoes = (role: MemberRole) => canAccess(role, DEFINICOES);

// Onde este perfil cria uma reserva, se cria: na lista de reservas ou, no balcão, no próprio balcão.
export function novaReservaDe(role: MemberRole): string | null {
  const rota = ["/disponibilidade", "/balcao"].find((p) => canAccess(role, p));
  return rota ? `${rota}?nova=1` : null;
}

export type Pesquisavel = "clientes" | "reservas" | "pratos" | "ingredientes";
const PESQUISA: [Pesquisavel, string][] = [
  ["clientes", "/clientes"],
  ["reservas", "/disponibilidade"],
  ["pratos", "/ementa"],
  ["ingredientes", "/despensa"],
];
// Só se pesquisa no que a pessoa pode abrir.
export const pesquisaDe = (role: MemberRole): Pesquisavel[] => PESQUISA.filter(([, rota]) => canAccess(role, rota)).map(([p]) => p);

// Início efectivo do role: o balcão abre no /balcao (é o seu ecrã de trabalho),
// a cozinha na Ementa. owner/gestor mantêm o Dashboard em INICIO.
export function homeForRole(role: MemberRole): string {
  if (role === "balcao") return "/balcao";
  if (role === "cozinha") return "/ementa";
  if (role === "consultor") return "/haccp";
  return INICIO;
}

// Por prefixo de segmento, para apanhar
// sub-rotas (ex.: /ementa/rever/:id herda de /ementa).
export function canAccess(role: MemberRole, pathname: string): boolean {
  // Consultor é leitura: as sub-rotas de escrita do HACCP ficam-lhe vedadas
  // mesmo por URL directo (a RLS do servidor é a defesa real; isto evita
  // renderizar botões de escrita que só falhariam no servidor).
  if (
    role === "consultor" &&
    WRITE_ONLY_HACCP.some((p) => pathname === p || pathname.startsWith(p + "/"))
  ) {
    return false;
  }
  if (dentro(pathname, "/pesquisa")) return pesquisaDe(role).length > 0;
  return [...DE_TODOS, ...ALLOWED[role]].some((p) => dentro(pathname, p));
}
