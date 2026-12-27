// Logótipos oficiais (manual das marcas, dezembro de 2026). Ficheiros tal e qual,
// de claude-memory/brand/marcas-2026-12: nunca redesenhar nem recolorir.
import restCor from "@/assets/site/marcas/nostos-rest-cor.svg";
import restUmaCor from "@/assets/site/marcas/nostos-rest-uma-cor.svg";
import restEscuro from "@/assets/site/marcas/nostos-rest-cor-fundo-escuro.svg";
import restBranco from "@/assets/site/marcas/nostos-rest-uma-cor-branco.svg";
import urbsCor from "@/assets/site/marcas/nostos-urbs-cor.svg";
import urbsUmaCor from "@/assets/site/marcas/nostos-urbs-uma-cor.svg";
import urbsEscuro from "@/assets/site/marcas/nostos-urbs-cor-fundo-escuro.svg";
import urbsBranco from "@/assets/site/marcas/nostos-urbs-uma-cor-branco.svg";
import pulseCor from "@/assets/site/marcas/nostos-pulse-cor.svg";
import pulseUmaCor from "@/assets/site/marcas/nostos-pulse-uma-cor.svg";
import pulseEscuro from "@/assets/site/marcas/nostos-pulse-cor-fundo-escuro.svg";
import pulseBranco from "@/assets/site/marcas/nostos-pulse-uma-cor-branco.svg";
import corpsCor from "@/assets/site/marcas/nostos-corps-cor.svg";
import corpsUmaCor from "@/assets/site/marcas/nostos-corps-uma-cor.svg";
import corpsEscuro from "@/assets/site/marcas/nostos-corps-cor-fundo-escuro.svg";
import corpsBranco from "@/assets/site/marcas/nostos-corps-uma-cor-branco.svg";
import nostos from "@/assets/site/marcas/nostos.svg";

export const LOGO_NOSTOS = nostos;
export const LOGOS = {
  rest: { cor: restCor, umaCor: restUmaCor, escuro: restEscuro, branco: restBranco },
  urbs: { cor: urbsCor, umaCor: urbsUmaCor, escuro: urbsEscuro, branco: urbsBranco },
  pulse: { cor: pulseCor, umaCor: pulseUmaCor, escuro: pulseEscuro, branco: pulseBranco },
  corps: { cor: corpsCor, umaCor: corpsUmaCor, escuro: corpsEscuro, branco: corpsBranco },
} as const;
