import { Separadores } from "@/components/barra/Separadores";
import { statusMeta, HACCP_TONE_CLASS } from "@/lib/haccp-status";

// Moldura do módulo HACCP. As secções estão em lib/roles.ts, com os outros menus: o consultor não vê a Receção.
export function HaccpLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container max-w-3xl py-6">
      <Separadores nome="HACCP" />
      {children}
    </div>
  );
}

// Chip de estado por célula (dia, turno, ponto). Cores por tom Costeiro.
// `pendingSync` tem precedência: um registo ainda na fila offline mostra-se
// "por sincronizar" (âmbar tracejado) em vez do estado do servidor, sem fingir
// que já está conforme/verificado.
export function HaccpChip({ status, pendingSync }: { status: string; pendingSync?: boolean }) {
  if (pendingSync) {
    return (
      <span className="inline-flex items-center rounded-full border border-dashed border-ambar-600 px-2.5 py-0.5 text-xs font-medium text-ambar-600">
        por sincronizar
      </span>
    );
  }
  const meta = statusMeta(status);
  return (
    <span
      className={
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium " +
        HACCP_TONE_CLASS[meta.tone]
      }
    >
      {meta.label}
    </span>
  );
}
