import { useQuery } from "@tanstack/react-query";
import { useActiveRestaurant } from "@/hooks/use-active-restaurant";
import { useIngredients } from "@/hooks/use-ingredients";
import { useMenuItems } from "@/hooks/use-menu";
import { supabase } from "@/integrations/supabase/client";
import { corresponde, limpar, MINIMO } from "@/lib/pesquisa";
import type { Pesquisavel } from "@/lib/roles";
import { todayServiceDate } from "@/lib/service-date";

export interface Achado {
  id: string;
  nome: string;
  detalhe: string;
  href: string;
}
export interface Grupo {
  que: Pesquisavel;
  itens: Achado[];
  haMais: boolean;
}

const MAXIMO = 8;
const dia = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "long" });

// Clientes e reservas leem-se da base (RLS por restaurante). Pratos e ingredientes são listas curtas que a aplicação já
// traz: comparam-se aqui, sem acentos.
export function usePesquisa(texto: string, onde: Pesquisavel[]) {
  const { data: restaurant, isError: semCasa } = useActiveRestaurant();
  const id = restaurant?.id;
  const q = limpar(texto);
  const ligada = !!id && q.length >= MINIMO;
  const tem = (p: Pesquisavel) => ligada && onde.includes(p);

  const clientes = useQuery({
    queryKey: ["pesquisa", id, "clientes", q],
    enabled: tem("clientes"),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("customers")
        .select("id, name, phone")
        .eq("restaurant_id", id as string)
        .or(`name.ilike.%${q}%,phone.ilike.%${q}%`)
        .order("name", { ascending: true })
        .limit(MAXIMO + 1);
      if (error) throw error;
      return (data ?? []).map((c): Achado => ({
        id: c.id,
        nome: c.name,
        detalhe: c.phone ?? "Sem telefone",
        href: `/clientes?${new URLSearchParams({ q: c.name, ficha: c.id })}`,
      }));
    },
  });

  const reservas = useQuery({
    queryKey: ["pesquisa", id, "reservas", q],
    enabled: tem("reservas"),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reservations")
        .select("id, customer_name, party_size, service_date, turn_id, turns(label)")
        .eq("restaurant_id", id as string)
        .gte("service_date", todayServiceDate())
        .neq("status", "cancelada")
        .or(`customer_name.ilike.%${q}%,customer_phone.ilike.%${q}%`)
        .order("service_date", { ascending: true })
        .limit(MAXIMO + 1);
      if (error) throw error;
      return (data ?? []).map((r): Achado => ({
        id: r.id,
        nome: r.customer_name,
        detalhe: [dia(r.service_date), (r.turns as { label: string } | null)?.label, `${r.party_size} ${r.party_size === 1 ? "pessoa" : "pessoas"}`].filter(Boolean).join(", "),
        href: `/disponibilidade?${new URLSearchParams({ data: r.service_date, ...(r.turn_id ? { turno: r.turn_id } : {}) })}`,
      }));
    },
  });

  const pratos = useMenuItems(tem("pratos") ? id : undefined);
  const ingredientes = useIngredients(tem("ingredientes") ? id : undefined);

  const listas: Record<Pesquisavel, { itens: Achado[]; aLer: boolean; falhou: boolean }> = {
    clientes: { itens: clientes.data ?? [], aLer: clientes.isPending, falhou: clientes.isError },
    reservas: { itens: reservas.data ?? [], aLer: reservas.isPending, falhou: reservas.isError },
    pratos: {
      itens: (pratos.data ?? []).filter((p) => corresponde(p.name, q)).map((p) => ({ id: p.id, nome: p.name, detalhe: "Ficha técnica do prato", href: `/ementa?ficha=${p.id}` })),
      aLer: pratos.isPending,
      falhou: pratos.isError,
    },
    ingredientes: {
      itens: (ingredientes.data ?? []).filter((i) => corresponde(i.name, q)).map((i) => ({ id: i.id, nome: i.name, detalhe: "Na despensa", href: `/despensa?${new URLSearchParams({ q: i.name })}` })),
      aLer: ingredientes.isPending,
      falhou: ingredientes.isError,
    },
  };
  const usadas = onde.map((p) => ({ que: p, ...listas[p] }));
  return {
    curta: q.length < MINIMO,
    aLer: ligada ? usadas.some((l) => l.aLer) : !id && !semCasa,
    falhou: semCasa || usadas.some((l) => l.falhou),
    grupos: usadas.filter((l) => l.itens.length > 0).map((l): Grupo => ({ que: l.que, itens: l.itens.slice(0, MAXIMO), haMais: l.itens.length > MAXIMO })),
  };
}
