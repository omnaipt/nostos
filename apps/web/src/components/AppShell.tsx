import type { ReactNode } from "react";
import { Barra } from "@/components/barra/Barra";
import { usePonte } from "@/hooks/use-ponte";

// A moldura do backoffice: a barra comum (sprint 09) e o ecrã. O que cada perfil vê decide-se em lib/roles.ts.
export function AppShell({ children }: { children: ReactNode }) {
  usePonte();
  return (
    <div className="app min-h-screen">
      <Barra />
      <main>{children}</main>
    </div>
  );
}
