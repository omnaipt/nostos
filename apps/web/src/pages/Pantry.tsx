import * as React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Separadores } from "@/components/barra/Separadores";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useActiveRestaurant } from "@/hooks/use-active-restaurant";
import { useIngredients, useUpdateIngredient } from "@/hooks/use-ingredients";
import {
  useCreateManualMovement,
  useLastPurchases,
  useStockMovements,
} from "@/hooks/use-stock";
import { useInternalUseThisMonth } from "@/hooks/use-consumo";
import { useMemberRole } from "@/hooks/use-member-role";
import { useLastAppliedImport } from "@/hooks/use-saft";
import { useIngredientFamilies } from "@/hooks/use-purchase-items";
import { formatCostCents } from "@/components/menu/PantryManager";
import { ArticlesPanel } from "@/components/pantry/ArticlesPanel";
import { ConsumoInternoDialog } from "@/components/pantry/ConsumoInternoDialog";
import { internalUseTotalCents, REASON_LABEL } from "@/lib/consumo";
import {
  computePantrySummary,
  formatQty,
  formatSignedQty,
  isBelowMin,
  isInternalNote,
  MOVEMENT_KIND_LABEL,
  sortPantry,
} from "@/lib/stock";
import type { Ingredient } from "@/lib/types";

// Despensa com saldos (0011): o que há, o que falta repor, e o rasto de cada
// ingrediente (entradas de faturas, abates do SAF-T, quebras). O saldo nunca
// se edita à mão — regista-se um movimento e o trigger aplica.

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-PT", { day: "numeric", month: "short" });
}

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("pt-PT", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Pantry() {
  const { data: restaurant, isLoading: loadingRest } = useActiveRestaurant();
  const restaurantId = restaurant?.id;
  const ingredientsQuery = useIngredients(restaurantId);
  const lastPurchasesQuery = useLastPurchases(restaurantId);
  const lastAppliedQuery = useLastAppliedImport(restaurantId);
  const familiesQuery = useIngredientFamilies(restaurantId);
  const familyName = React.useMemo(
    () => new Map((familiesQuery.data ?? []).map((f) => [f.id, f.name])),
    [familiesQuery.data],
  );
  const { role } = useMemberRole();
  const canRegisterConsumo = role === "owner" || role === "gestor" || role === "cozinha";
  const internalUseQuery = useInternalUseThisMonth(restaurantId);

  const [params] = useSearchParams();
  const [search, setSearch] = React.useState(params.get("q") ?? "");
  const [selected, setSelected] = React.useState<Ingredient | null>(null);
  const [consumoOpen, setConsumoOpen] = React.useState(false);

  // Total do consumo interno do mês, ao custo médio corrente (só o dono o vê).
  const internalUseCents = React.useMemo(() => {
    if (!internalUseQuery.data || !ingredientsQuery.data) return 0;
    const cost = new Map(ingredientsQuery.data.map((i) => [i.id, i.cost_per_unit_cents]));
    return internalUseTotalCents(internalUseQuery.data, cost);
  }, [internalUseQuery.data, ingredientsQuery.data]);

  const loading = loadingRest || ingredientsQuery.isLoading;
  const summary = React.useMemo(
    () => (ingredientsQuery.data ? computePantrySummary(ingredientsQuery.data) : null),
    [ingredientsQuery.data],
  );
  const rows = React.useMemo(() => {
    if (!ingredientsQuery.data) return [];
    const term = search.trim().toLocaleLowerCase("pt");
    const filtered = term
      ? ingredientsQuery.data.filter((i) => i.name.toLocaleLowerCase("pt").includes(term))
      : ingredientsQuery.data;
    // Agrupa por família (mesma família aparece junta); sem família fica no fim.
    // Ordenação estável: dentro de cada grupo mantém a ordem de sortPantry.
    const base = sortPantry(filtered);
    return [...base].sort((a, b) => {
      const fa = a.family_id ? (familyName.get(a.family_id) ?? "") : null;
      const fb = b.family_id ? (familyName.get(b.family_id) ?? "") : null;
      if (fa === fb) return 0;
      if (fa == null) return 1;
      if (fb == null) return -1;
      return fa.localeCompare(fb, "pt");
    });
  }, [ingredientsQuery.data, search, familyName]);

  // Mantém o dialog em sincronia com o saldo refrescado após um movimento.
  const selectedLive =
    (selected && ingredientsQuery.data?.find((i) => i.id === selected.id)) ?? selected;

  return (
    <div className="container max-w-5xl py-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-atlantico-900">Despensa</h1>
          <p className="text-sm text-muted-foreground">
            Saldos, alertas de reposição e rasto de movimentos por ingrediente
          </p>
        </div>
        {canRegisterConsumo && restaurantId && (
          <Button variant="outline" size="sm" onClick={() => setConsumoOpen(true)}>
            Registar consumo interno
          </Button>
        )}
      </header>
      <Separadores nome="Despensa" />

      {ingredientsQuery.isError && (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            Não foi possível carregar a despensa.
          </CardContent>
        </Card>
      )}

      {!ingredientsQuery.isError && loading && (
        <div className="space-y-2">
          <div className="mb-6 grid grid-cols-3 gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      )}

      {!ingredientsQuery.isError && !loading && summary && (
        <>
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatBox
              label="Abaixo do mínimo"
              value={String(summary.belowMinCount)}
              bad={summary.belowMinCount > 0}
            />
            <StatBox label="Valor em stock" value={formatCostCents(summary.stockValueCents)} />
            <div className="rounded-lg border border-input bg-card p-3">
              <p className="text-xs text-muted-foreground">Último fecho aplicado</p>
              {lastAppliedQuery.data ? (
                <>
                  <p className="mt-1 font-display text-2xl font-semibold text-atlantico-900">
                    {formatDate(lastAppliedQuery.data.applied_at ?? lastAppliedQuery.data.created_at)}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {lastAppliedQuery.data.filename ?? "sem nome"} ·{" "}
                    {lastAppliedQuery.data.invoices_count} faturas
                  </p>
                </>
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                  Nenhum ainda.{" "}
                  <Link to="/fecho-dia" className="underline">
                    importar SAF-T
                  </Link>
                </p>
              )}
            </div>
          </div>

          {role === "owner" && (
            <div className="mb-4 rounded-lg border border-input bg-card p-3">
              <p className="text-xs text-muted-foreground">Consumo interno este mês (ao custo médio)</p>
              <p className="mt-1 font-display text-xl font-semibold text-atlantico-900">
                {formatCostCents(internalUseCents)}
              </p>
            </div>
          )}

          <div className="mb-4 flex items-center gap-3">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Procurar ingrediente…"
              aria-label="Procurar ingrediente"
              className="max-w-xs"
            />
            <p className="text-xs text-muted-foreground">
              {rows.length} de {ingredientsQuery.data?.length ?? 0} ingredientes
            </p>
          </div>

          {rows.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center text-sm text-muted-foreground">
                {search ? "Nenhum ingrediente corresponde à pesquisa." : "A despensa está vazia."}
              </CardContent>
            </Card>
          )}

          {rows.length > 0 && (
            <div className="overflow-hidden rounded-md border border-input">
              <div className="hidden grid-cols-[1fr_110px_110px_110px_110px_90px] gap-2 border-b border-input bg-muted/50 px-3 py-2 text-xs font-medium text-muted-foreground sm:grid">
                <span>Ingrediente</span>
                <span className="text-right">Saldo</span>
                <span className="text-right">Mínimo</span>
                <span className="text-right">Custo/un</span>
                <span className="text-right">Última entrada</span>
                <span className="text-right">Estado</span>
              </div>
              <ul>
                {rows.map((i) => (
                  <PantryRow
                    key={i.id}
                    restaurantId={restaurantId as string}
                    ingredient={i}
                    familyLabel={i.family_id ? (familyName.get(i.family_id) ?? null) : null}
                    lastPurchase={lastPurchasesQuery.data?.get(i.id) ?? null}
                    onOpen={() => setSelected(i)}
                  />
                ))}
              </ul>
            </div>
          )}

          <p className="mt-6 text-xs text-muted-foreground">
            O saldo é aplicado pelos movimentos (entradas, abates do fecho SAF-T, quebras e
            ajustes). Para corrigir um saldo, registe um ajuste: os movimentos não se editam.
            O mínimo define quando o ingrediente pede &quot;repor&quot;; deixar vazio dispensa
            o alerta.
          </p>
        </>
      )}

      {selectedLive && restaurantId && (
        <MovementsDialog
          restaurantId={restaurantId}
          ingredient={selectedLive}
          onClose={() => setSelected(null)}
        />
      )}

      {consumoOpen && restaurantId && (
        <ConsumoInternoDialog restaurantId={restaurantId} onClose={() => setConsumoOpen(false)} />
      )}
    </div>
  );
}

function StatBox({ label, value, bad }: { label: string; value: string; bad?: boolean }) {
  return (
    <div
      className={
        "rounded-lg border p-3 " +
        (bad ? "border-destructive/40 bg-destructive/10" : "border-input bg-card")
      }
    >
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={"mt-1 font-display text-2xl font-semibold " + (bad ? "text-destructive" : "text-atlantico-900")}>{value}</p>
    </div>
  );
}

function PantryRow({
  restaurantId,
  ingredient,
  familyLabel,
  lastPurchase,
  onOpen,
}: {
  restaurantId: string;
  ingredient: Ingredient;
  familyLabel: string | null;
  lastPurchase: string | null;
  onOpen: () => void;
}) {
  const below = isBelowMin(ingredient);
  // A linha inteira continua clicável (abre os movimentos); o botão no nome dá
  // o acesso por teclado, e o campo do mínimo trava a propagação do clique.
  return (
    <li
      onClick={onOpen}
      className={
        "grid cursor-pointer grid-cols-2 items-center gap-2 border-b border-input px-3 py-2 text-sm last:border-b-0 hover:bg-muted/50 sm:grid-cols-[1fr_110px_110px_110px_110px_90px] " +
        (below ? "bg-destructive/5" : "")
      }
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
        className="min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Ver movimentos de ${ingredient.name}`}
      >
        <span className="block truncate font-medium">{ingredient.name}</span>
        {familyLabel && (
          <span className="block truncate text-xs text-muted-foreground">{familyLabel}</span>
        )}
      </button>
      <span className={"text-right tabular-nums " + (below ? "font-semibold text-destructive" : "")}>
        {formatQty(ingredient.stock_qty)} {ingredient.unit}
      </span>
      <span className="hidden justify-end sm:flex">
        <MinThresholdField restaurantId={restaurantId} ingredient={ingredient} />
      </span>
      <span className="hidden text-right tabular-nums text-muted-foreground sm:block">
        {formatCostCents(ingredient.cost_per_unit_cents)}
      </span>
      <span className="hidden text-right text-xs text-muted-foreground sm:block">
        {lastPurchase ? formatDate(lastPurchase) : "—"}
      </span>
      <span className="text-right">
        {below ? (
          <span className="inline-flex rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">
            repor
          </span>
        ) : (
          <span className="inline-flex rounded-full bg-[hsl(var(--status-seated-bg))] px-2 py-0.5 text-xs font-medium text-[hsl(var(--status-seated-fg))]">
            ok
          </span>
        )}
      </span>
    </li>
  );
}

// Gap B (auditoria 29-07): o mínimo existia na BD e mostrava-se, mas não havia
// onde o definir. Edição inline, blur grava via RLS (padrão das doses do
// editor v2). Vazio = sem alerta (estado de incentivo, não de erro).
function MinThresholdField({
  restaurantId,
  ingredient,
}: {
  restaurantId: string;
  ingredient: Ingredient;
}) {
  const update = useUpdateIngredient(restaurantId);
  const served =
    ingredient.low_stock_threshold != null
      ? String(ingredient.low_stock_threshold).replace(".", ",")
      : "";
  const [value, setValue] = React.useState(served);
  React.useEffect(() => setValue(served), [served]);

  function save() {
    const trimmed = value.trim();
    const next = trimmed === "" ? null : Number(trimmed.replace(",", "."));
    if (next !== null && (!Number.isFinite(next) || next < 0)) {
      toast.error("Mínimo inválido.");
      setValue(served);
      return;
    }
    if (next === ingredient.low_stock_threshold) return;
    update.mutate(
      { id: ingredient.id, patch: { low_stock_threshold: next } },
      {
        onSuccess: () =>
          toast.success(
            next === null
              ? `Mínimo de ${ingredient.name} removido`
              : `Mínimo de ${ingredient.name}: ${formatQty(next)} ${ingredient.unit}`,
          ),
        onError: (e) =>
          toast.error(e instanceof Error ? e.message : "Não foi possível guardar o mínimo."),
      },
    );
  }

  return (
    <span className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
      <Input
        aria-label={`Mínimo de ${ingredient.name} (${ingredient.unit})`}
        inputMode="decimal"
        placeholder="—"
        className="h-7 w-20 text-right text-xs tabular-nums"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={save}
        onKeyDown={(e) => {
          if (e.key === "Enter") (e.target as HTMLInputElement).blur();
        }}
      />
      <span className="text-xs text-muted-foreground">{ingredient.unit}</span>
    </span>
  );
}

// ── Dialog de movimentos + registo manual de quebra/ajuste ───────────────────

function MovementsDialog({
  restaurantId,
  ingredient,
  onClose,
}: {
  restaurantId: string;
  ingredient: Ingredient;
  onClose: () => void;
}) {
  const movementsQuery = useStockMovements(restaurantId, ingredient.id);
  const [showForm, setShowForm] = React.useState(false);
  const [kindFilter, setKindFilter] = React.useState<string>("all");

  const movements = React.useMemo(() => {
    const all = movementsQuery.data ?? [];
    return kindFilter === "all" ? all : all.filter((m) => m.kind === kindFilter);
  }, [movementsQuery.data, kindFilter]);

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={ingredient.name}
      description={`Saldo atual: ${formatQty(ingredient.stock_qty)} ${ingredient.unit}${
        isBelowMin(ingredient) ? " · abaixo do mínimo" : ""
      }`}
      className="sm:max-w-xl"
    >
      <div className="mb-4 space-y-3">
        {showForm ? (
          <ManualMovementForm
            restaurantId={restaurantId}
            ingredient={ingredient}
            onDone={() => setShowForm(false)}
          />
        ) : (
          <Button variant="outline" size="sm" onClick={() => setShowForm(true)}>
            Registar quebra/ajuste
          </Button>
        )}
        {/* Mínimo também aqui: em mobile a coluna da lista está escondida. */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          Mínimo de reposição
          <MinThresholdField restaurantId={restaurantId} ingredient={ingredient} />
        </div>
        {/* Stock S2: modo de consumo do ingrediente. */}
        <DepletionModeField restaurantId={restaurantId} ingredient={ingredient} />
        {/* Stock S1: artigos de compra, família e peso médio por unidade. */}
        <ArticlesPanel restaurantId={restaurantId} ingredient={ingredient} />
      </div>

      <div className="mb-2 flex items-center gap-2">
        <Label htmlFor="mov-filter" className="text-xs text-muted-foreground">
          Filtrar
        </Label>
        <Select
          id="mov-filter"
          value={kindFilter}
          onChange={(e) => setKindFilter(e.target.value)}
          className="h-8 w-48 text-xs"
        >
          <option value="all">Todos os tipos</option>
          <option value="purchase">{MOVEMENT_KIND_LABEL.purchase}</option>
          <option value="sale_depletion">{MOVEMENT_KIND_LABEL.sale_depletion}</option>
          <option value="internal_use">{MOVEMENT_KIND_LABEL.internal_use}</option>
          <option value="waste">{MOVEMENT_KIND_LABEL.waste}</option>
          <option value="adjustment">{MOVEMENT_KIND_LABEL.adjustment}</option>
        </Select>
      </div>

      {movementsQuery.isLoading && (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      )}
      {movementsQuery.isError && (
        <p className="py-6 text-center text-sm text-muted-foreground">
          Não foi possível carregar os movimentos.
        </p>
      )}
      {movementsQuery.data && movements.length === 0 && (
        <p className="py-6 text-center text-sm text-muted-foreground">
          {kindFilter === "all"
            ? "Ainda sem movimentos. As entradas de faturas e os abates do fecho SAF-T aparecem aqui."
            : "Sem movimentos deste tipo."}
        </p>
      )}
      {movements.length > 0 && (
        <ul className="divide-y divide-input rounded-md border border-input">
          {movements.map((m) => (
            <li key={m.id} className="flex items-center gap-3 px-3 py-2 text-sm">
              <div className="min-w-0 flex-1">
                <p className="font-medium">
                  {MOVEMENT_KIND_LABEL[m.kind] ?? m.kind}
                  {m.reason && (
                    <span className="ml-2 font-normal text-muted-foreground">
                      {REASON_LABEL[m.reason] ?? m.reason}
                    </span>
                  )}
                  {m.source_ref && (
                    <span className="ml-2 font-normal text-muted-foreground">{m.source_ref}</span>
                  )}
                  {m.estimated && (
                    <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                      estimado
                    </span>
                  )}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatDateTime(m.created_at)}
                  {m.note && !isInternalNote(m.note) && <> · {m.note}</>}
                </p>
              </div>
              <span
                className={
                  "shrink-0 tabular-nums font-semibold " +
                  (m.qty >= 0 ? "text-[hsl(var(--status-seated-fg))]" : "text-destructive")
                }
              >
                {formatSignedQty(m.qty)} {m.unit}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Dialog>
  );
}

// Stock S2: modo de consumo do ingrediente (pela ficha técnica ou apurado na
// contagem). Grava via RLS; a frase de ajuda explica a consequência.
function DepletionModeField({
  restaurantId,
  ingredient,
}: {
  restaurantId: string;
  ingredient: Ingredient;
}) {
  const update = useUpdateIngredient(restaurantId);
  const mode = ingredient.depletion_mode === "contagem" ? "contagem" : "ficha";

  function change(next: string) {
    if (next === mode) return;
    update.mutate(
      { id: ingredient.id, patch: { depletion_mode: next } },
      {
        onSuccess: () =>
          toast.success(
            next === "contagem"
              ? `${ingredient.name}: consumo apurado na contagem`
              : `${ingredient.name}: consumo pela ficha técnica`,
          ),
        onError: (e) =>
          toast.error(e instanceof Error ? e.message : "Não foi possível guardar o modo."),
      },
    );
  }

  return (
    <div className="space-y-1">
      <Label htmlFor="dep-mode" className="text-xs text-muted-foreground">
        Modo de consumo
      </Label>
      <Select
        id="dep-mode"
        value={mode}
        onChange={(e) => change(e.target.value)}
        className="h-8 text-xs"
      >
        <option value="ficha">Pela ficha técnica</option>
        <option value="contagem">Apurado na contagem</option>
      </Select>
      <p className="text-xs text-muted-foreground">
        {mode === "contagem"
          ? "Não sai do stock por cada venda nem por consumo interno; o gasto apura-se na contagem (azeite de mesa, sal, guardanapos)."
          : "Sai do stock pela ficha técnica a cada venda e consumo interno."}
      </p>
    </div>
  );
}

function ManualMovementForm({
  restaurantId,
  ingredient,
  onDone,
}: {
  restaurantId: string;
  ingredient: Ingredient;
  onDone: () => void;
}) {
  const create = useCreateManualMovement(restaurantId);
  const [kind, setKind] = React.useState<"waste" | "adjustment">("waste");
  const [direction, setDirection] = React.useState<"out" | "in">("out");
  const [qty, setQty] = React.useState("");
  const [note, setNote] = React.useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n = Number(qty.trim().replace(",", "."));
    if (!Number.isFinite(n) || n <= 0) {
      toast.error("Indique uma quantidade maior que zero.");
      return;
    }
    // Quebra é sempre saída; ajuste segue a direcção escolhida. O sinal é
    // validado também pelo constraint stock_movements_sign_coherent.
    const signed = kind === "waste" || direction === "out" ? -n : n;
    create.mutate(
      {
        ingredientId: ingredient.id,
        unit: ingredient.unit,
        kind,
        qty: signed,
        note: note.trim() || null,
      },
      {
        onSuccess: () => {
          toast.success("Movimento registado.");
          onDone();
        },
        onError: (err) =>
          toast.error(err instanceof Error ? err.message : "Não foi possível registar."),
      },
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-md border border-input bg-muted/30 p-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label htmlFor="mov-kind">Tipo</Label>
          <Select
            id="mov-kind"
            value={kind}
            onChange={(e) => setKind(e.target.value as "waste" | "adjustment")}
          >
            <option value="waste">Quebra (saída)</option>
            <option value="adjustment">Ajuste</option>
          </Select>
        </div>
        {kind === "adjustment" ? (
          <div className="space-y-1">
            <Label htmlFor="mov-dir">Sentido</Label>
            <Select
              id="mov-dir"
              value={direction}
              onChange={(e) => setDirection(e.target.value as "out" | "in")}
            >
              <option value="out">Saída (−)</option>
              <option value="in">Entrada (+)</option>
            </Select>
          </div>
        ) : (
          <div />
        )}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label htmlFor="mov-qty">Quantidade ({ingredient.unit})</Label>
          <Input
            id="mov-qty"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            inputMode="decimal"
            placeholder={`ex.: 1,5`}
            autoFocus
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="mov-note">Nota (opcional)</Label>
          <Input
            id="mov-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="ex.: caiu ao chão"
          />
        </div>
      </div>
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={create.isPending}>
          {create.isPending ? "A registar…" : "Registar"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onDone}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
