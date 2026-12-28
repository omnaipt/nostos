import * as React from "react";
import { Link } from "react-router-dom";
import { useActiveRestaurant } from "@/hooks/use-active-restaurant";
import { useOwnerSummary, type WeekSummary } from "@/hooks/use-owner-summary";
import { useIngredients } from "@/hooks/use-ingredients";
import { useItemVariants, useMenuItems } from "@/hooks/use-menu";
import { useTechSheetLines, useTechSheets } from "@/hooks/use-tech-sheets";
import { useLastAppliedImport } from "@/hooks/use-saft";
import { useHaccpServiceDate, useHaccpTurnStatus } from "@/hooks/use-haccp-status";
import { useHaccpNonconformities } from "@/hooks/use-haccp-nc";
import { useHaccpAlerts } from "@/hooks/use-haccp-alerts";
import { HaccpAlertsBanner } from "@/components/haccp/HaccpAlertsBanner";
import { computeMenuMargins } from "@/lib/types";
import { computePantrySummary } from "@/lib/stock";
import { Skeleton } from "@/components/ui/skeleton";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ponte } from "@/components/Ponte";
import { usePendingFirst } from "@/hooks/use-pending-first";
import { isBelowMin } from "@/lib/stock";
import { lerCasa } from "@/lib/leitura-casa";
import { origemDoRest } from "@/lib/dominios";

// Saudação na voz da casa, por hora do dia (direcção Costeiro 29-07).
function saudacao(): string {
  const h = new Date().getHours();
  if (h >= 6 && h < 13) return "Bom dia.";
  if (h >= 13 && h < 20) return "Boa tarde.";
  return "Boa noite.";
}

export default function Dashboard() {
  const { data: restaurant } = useActiveRestaurant();
  const publicUrl = restaurant?.slug ? `${origemDoRest()}/r/${restaurant.slug}` : null;
  const menuUrl = restaurant?.slug ? `${origemDoRest()}/m/${restaurant.slug}` : null;
  // Take-away só tem link quando a casa o liga nas Definições (0022); enquanto
  // takeaway_enabled for false, a página pública rejeita as encomendas, por
  // isso mostrar o link seria oferecer uma porta fechada.
  const takeawayUrl = restaurant?.slug && restaurant.takeaway_enabled
    ? `${origemDoRest()}/m/${restaurant.slug}/levar`
    : null;
  const summaryQuery = useOwnerSummary(restaurant?.id);

  // Margens (S3): food cost médio + pratos abaixo do alvo, derivados das fichas.
  const itemsQuery = useMenuItems(restaurant?.id);
  const variantsQuery = useItemVariants(restaurant?.id);
  const sheetsQuery = useTechSheets(restaurant?.id);
  const sheetLinesQuery = useTechSheetLines(restaurant?.id);
  const ingredientsQuery = useIngredients(restaurant?.id);
  const margins = React.useMemo(() => {
    if (!itemsQuery.data || !restaurant) return null;
    // Gap E: pratos `variants` contam nos alertas e no "Fichas completas"
    // pela variante principal.
    const variantsByItem = new Map<string, { price_cents: number | null; is_default: boolean }[]>();
    for (const v of variantsQuery.data ?? []) {
      const arr = variantsByItem.get(v.item_id) ?? [];
      arr.push({ price_cents: v.price_cents, is_default: v.is_default });
      variantsByItem.set(v.item_id, arr);
    }
    return computeMenuMargins(
      itemsQuery.data,
      sheetsQuery.data ?? [],
      sheetLinesQuery.data ?? [],
      new Map(
        (ingredientsQuery.data ?? []).map((i) => [
          i.id,
          { unit: i.unit, cost_per_unit_cents: i.cost_per_unit_cents },
        ]),
      ),
      restaurant.target_margin_pct ?? 65,
      variantsByItem,
    );
  }, [itemsQuery.data, variantsQuery.data, sheetsQuery.data, sheetLinesQuery.data, ingredientsQuery.data, restaurant]);

  // Despensa + fecho SAF-T (0011/0012): alerta de reposição e último fecho.
  const pantry = React.useMemo(
    () => (ingredientsQuery.data ? computePantrySummary(ingredientsQuery.data) : null),
    [ingredientsQuery.data],
  );
  const lastAppliedQuery = useLastAppliedImport(restaurant?.id);

  // HACCP (S3): estado de hoje, NC abertas e alertas para o cartão do Dashboard.
  const haccpToday = useHaccpServiceDate(restaurant?.id).data;
  const haccpStatusQuery = useHaccpTurnStatus(restaurant?.id, haccpToday);
  const haccpNcQuery = useHaccpNonconformities(restaurant?.id);
  const { alerts: haccpAlerts, isLoading: haccpLoading } = useHaccpAlerts(restaurant?.id);
  const haccp = React.useMemo(() => {
    const groups = haccpStatusQuery.data ?? [];
    const recorded = groups.reduce((a, g) => a + g.verifiedCount, 0);
    const expected = groups.reduce((a, g) => a + g.total, 0);
    const ncOpen = (haccpNcQuery.data ?? []).filter((n) => n.nc_status === "aberta").length;
    return { recorded, expected, ncOpen };
  }, [haccpStatusQuery.data, haccpNcQuery.data]);

  // A ponte: o registo mais urgente da casa e o que ele quer dizer hoje. Só com tudo lido e sem erros, para nunca
  // dizer "nada à espera" quando houve uma leitura que falhou.
  const primeiraQuery = usePendingFirst(restaurant?.id);
  const leituras = [summaryQuery, primeiraQuery, ingredientsQuery, itemsQuery, variantsQuery, sheetsQuery, sheetLinesQuery, haccpStatusQuery, haccpNcQuery];
  const falhou = leituras.some((q) => q.isError);
  const aLer = !falhou && (haccpLoading || leituras.some((q) => q.data === undefined));
  const casa =
    !falhou && !aLer && summaryQuery.data
      ? lerCasa({
          fuso: restaurant?.timezone ?? "Europe/Lisbon",
          pendentes: summaryQuery.data.pendingNow,
          primeira: primeiraQuery.data ?? null,
          alertas: haccpAlerts,
          emFalta: (ingredientsQuery.data ?? []).filter(isBelowMin),
          abaixo: (margins?.rows ?? []).filter((r) => r.belowTarget),
          alvo: restaurant?.target_margin_pct ?? 65,
          semana: { reservas: summaryQuery.data.current.total, pessoas: summaryQuery.data.current.pax },
        })
      : null;
  // O alerta que já está em grande não se repete na faixa.
  const alertasResto = casa?.tema === "haccp" ? haccpAlerts.slice(1) : haccpAlerts;

  return (
    <div className="container py-8">
      <header className="mb-6">
        <h1 className="font-display text-atlantico-900">{saudacao()}</h1>
      </header>

      {aLer && <Skeleton className="mb-6 h-60 w-full" />}
      {casa && (
        <section aria-label="O que está à espera" className="mb-6 rounded-[20px] bg-card">
          <Ponte havia={casa.havia} titulo={<h2>{casa.titulo}</h2>} frase={casa.frase} sub={casa.sub} />
          {casa.acao && (
            <div className="p-4 sm:px-6">
              <Link to={casa.acao.to} className={buttonVariants({ className: "w-full sm:w-auto" })}>{casa.acao.texto}</Link>
            </div>
          )}
        </section>
      )}
      <HaccpAlertsBanner alerts={alertasResto} />
      {(publicUrl || menuUrl || takeawayUrl) && (
        <div className="mb-6 space-y-1 rounded-md border border-input bg-card p-3 text-sm">
          {publicUrl && (
            <p>
              <span className="text-muted-foreground">Reservas (link público): </span>
              <a href={publicUrl} target="_blank" rel="noreferrer" className="font-medium underline">
                {publicUrl}
              </a>
            </p>
          )}
          {menuUrl && (
            <p>
              <span className="text-muted-foreground">Menu (link público): </span>
              <a href={menuUrl} target="_blank" rel="noreferrer" className="font-medium underline">
                {menuUrl}
              </a>
              <Link to="/ementa" className="ml-2 text-muted-foreground underline">
                QR para imprimir
              </Link>
            </p>
          )}
          {takeawayUrl && (
            <p>
              <span className="text-muted-foreground">Take-away (link público): </span>
              <a href={takeawayUrl} target="_blank" rel="noreferrer" className="font-medium underline">
                {takeawayUrl}
              </a>
            </p>
          )}
        </div>
      )}
      {/* Resumo semanal do dono (v0 do relatório da S2) */}
      <section aria-label="Resumo da semana" className="mb-8">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">
          Esta semana
          {summaryQuery.data && (
            <span className="font-normal"> · {formatRange(summaryQuery.data.current)}</span>
          )}
        </h2>
        {summaryQuery.isLoading && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        )}
        {summaryQuery.isError && (
          <p className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
            Não foi possível carregar o resumo.
          </p>
        )}
        {summaryQuery.data && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <Stat
              label="Reservas"
              value={summaryQuery.data.current.total}
              delta={summaryQuery.data.current.total - summaryQuery.data.previous.total}
            />
            <Stat
              label="Pelo link público"
              value={summaryQuery.data.current.publicCount}
              delta={summaryQuery.data.current.publicCount - summaryQuery.data.previous.publicCount}
            />
            <Stat
              label="Pax"
              value={summaryQuery.data.current.pax}
              delta={summaryQuery.data.current.pax - summaryQuery.data.previous.pax}
            />
            <Stat
              label="Clientes novos"
              value={summaryQuery.data.current.newCustomers}
              delta={summaryQuery.data.current.newCustomers - summaryQuery.data.previous.newCustomers}
            />
            <Stat
              label="No-shows"
              value={summaryQuery.data.current.noShows}
              delta={summaryQuery.data.current.noShows - summaryQuery.data.previous.noShows}
              invert
            />
            <Stat
              label="Por confirmar"
              value={summaryQuery.data.pendingNow}
              highlight={summaryQuery.data.pendingNow > 0}
            />
          </div>
        )}
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader><CardTitle>Disponibilidade</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">Ver mesas e turnos do dia e gerir reservas.</p>
            <Link to="/disponibilidade" className={buttonVariants()}>Abrir disponibilidade</Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Ementa</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Pratos, pratos do dia, doses, fichas técnicas e o QR do menu.
            </p>
            <Link to="/ementa" className={buttonVariants({ variant: "outline" })}>Abrir ementa</Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Clientes</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">Consultar fichas de cliente, notas e histórico de reservas.</p>
            <Link to="/clientes" className={buttonVariants({ variant: "outline" })}>Abrir clientes</Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Definições</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Mesas, turnos, margem alvo, catálogo da despensa e tom da casa.
            </p>
            <Link to="/definicoes" className={buttonVariants({ variant: "outline" })}>Abrir definições</Link>
          </CardContent>
        </Card>
        <Card
          className={
            margins && margins.belowTargetCount > 0 ? "border-destructive/50" : undefined
          }
        >
          <CardHeader><CardTitle>Margens</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {margins && margins.completeCount > 0 ? (
                <>
                  Food cost médio{" "}
                  <strong className="text-foreground">
                    {margins.avgFoodCostPct != null ? `${margins.avgFoodCostPct.toFixed(0)}%` : "—"}
                  </strong>
                  {margins.belowTargetCount > 0 ? (
                    <>
                      {" "}·{" "}
                      <strong className="text-destructive">
                        {margins.belowTargetCount} prato{margins.belowTargetCount > 1 ? "s" : ""} abaixo do alvo
                      </strong>
                    </>
                  ) : (
                    <> · todos os pratos no alvo</>
                  )}
                </>
              ) : (
                "As fichas técnicas dão o food cost e a margem de cada prato."
              )}
            </p>
            <Link
              to="/margens"
              className={buttonVariants(
                margins && margins.belowTargetCount > 0 ? {} : { variant: "outline" },
              )}
            >
              Abrir margens
            </Link>
          </CardContent>
        </Card>
        <Card className={haccp.ncOpen > 0 ? "border-destructive/50" : undefined}>
          <CardHeader><CardTitle>HACCP</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Hoje:{" "}
                <strong className="text-foreground">
                  {haccp.recorded} de {haccp.expected}
                </strong>{" "}
                verificações
                {haccp.ncOpen > 0 && (
                  <>
                    {" · "}
                    <strong className="text-destructive">
                      {haccp.ncOpen} NC aberta{haccp.ncOpen > 1 ? "s" : ""}
                    </strong>
                  </>
                )}
              </p>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-atlantico-700"
                  style={{ width: `${haccp.expected > 0 ? Math.round((haccp.recorded / haccp.expected) * 100) : 0}%` }}
                  aria-hidden="true"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Link to="/haccp" className={buttonVariants({ variant: "outline" })}>Abrir HACCP</Link>
              <Link to="/haccp/dossie" className={buttonVariants({ variant: "outline" })}>Dossiê</Link>
            </div>
          </CardContent>
        </Card>
        <Card className={pantry && pantry.belowMinCount > 0 ? "border-destructive/50" : undefined}>
          <CardHeader><CardTitle>Despensa</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {pantry && pantry.belowMinCount > 0 ? (
                <strong className="text-destructive">
                  {pantry.belowMinCount} ingrediente{pantry.belowMinCount > 1 ? "s" : ""} abaixo do
                  mínimo
                </strong>
              ) : (
                "Saldos, alertas de reposição e rasto de movimentos."
              )}
            </p>
            <Link
              to="/despensa"
              className={buttonVariants(
                pantry && pantry.belowMinCount > 0 ? {} : { variant: "outline" },
              )}
            >
              Abrir despensa
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Fecho do dia (SAF-T)</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {lastAppliedQuery.data
                ? `Último fecho: ${new Date(
                    lastAppliedQuery.data.applied_at ?? lastAppliedQuery.data.created_at,
                  ).toLocaleDateString("pt-PT", { day: "numeric", month: "short" })} · ${
                    lastAppliedQuery.data.invoices_count
                  } faturas`
                : "Importar o SAF-T do dia: as vendas abatem a despensa pelas fichas."}
            </p>
            <Link to="/fecho-dia" className={buttonVariants({ variant: "outline" })}>
              Abrir fecho do dia
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function formatRange(week: WeekSummary): string {
  const fmt = (iso: string) => {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("pt-PT", { day: "numeric", month: "short" });
  };
  return `${fmt(week.weekStart)} a ${fmt(week.weekEnd)}`;
}

function Stat({
  label,
  value,
  delta,
  invert,
  highlight,
}: {
  label: string;
  value: number;
  delta?: number;
  invert?: boolean;
  highlight?: boolean;
}) {
  // invert: para métricas más (no-shows), subir é mau.
  const good = delta !== undefined && delta !== 0 && (invert ? delta < 0 : delta > 0);
  const bad = delta !== undefined && delta !== 0 && (invert ? delta > 0 : delta < 0);
  return (
    <div
      className={
        "rounded-lg border p-3 " +
        (highlight
          ? "border-[hsl(var(--status-pending-fg))]/40 bg-[hsl(var(--status-pending-bg))]"
          : "border-input bg-card")
      }
    >
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold text-atlantico-900">{value}</p>
      {delta !== undefined && (
        <p
          className={
            "text-xs " +
            (good
              ? "text-[hsl(var(--status-seated-fg))]"
              : bad
                ? "text-destructive"
                : "text-muted-foreground")
          }
        >
          {delta > 0 ? "+" : ""}
          {delta} vs semana anterior
        </p>
      )}
    </div>
  );
}
