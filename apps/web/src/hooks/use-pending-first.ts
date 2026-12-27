import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { todayServiceDate } from "@/lib/service-date";
import type { ReservaPendente } from "@/lib/leitura-casa";

// A reserva por confirmar que chega primeiro, para abrir o dia. Só leitura, com o âmbito da RLS.
export function usePendingFirst(restaurantId: string | undefined) {
  return useQuery({
    queryKey: ["pending-first", restaurantId],
    queryFn: async (): Promise<ReservaPendente | null> => {
      const { data, error } = await supabase
        .from("reservations")
        .select("customer_name, party_size, reserved_at, created_at, notes")
        .eq("restaurant_id", restaurantId as string)
        .eq("status", "pendente")
        .gte("service_date", todayServiceDate())
        .order("reserved_at", { ascending: true })
        .limit(1);
      if (error) throw error;
      return data?.[0] ?? null;
    },
    enabled: !!restaurantId,
    staleTime: 60 * 1000,
  });
}
