"use client";

import { useState } from "react";
import { Filter, ListFilter, Search, X } from "lucide-react";
import { CATEGORY_META } from "@/lib/catalog";
import { CATEGORY_IDS } from "@/lib/types";
import { useI18n } from "@/lib/i18n";
import { ProductCard } from "./product-card";
import { useBuilderProducts } from "./use-products";
import type { ConditionPref, SortMode } from "./use-products";
import type { BuildComponentSelection, CategoryId, MarketMode, PriceOverride, UseCaseId } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  active: CategoryId; components: Record<string, BuildComponentSelection | undefined>; mode: MarketMode;
  useCase: UseCaseId | null; overrides: Record<string, PriceOverride>;
  onAdd: (category: CategoryId, productId: string, condition: "new" | "used") => void;
  onRemove: (category: CategoryId) => void; onCondition: (category: CategoryId, condition: "new" | "used") => void;
}

export function BuilderBrowser({ active, components, mode, useCase, overrides, onAdd, onRemove, onCondition }: Props) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("recommended");
  const [conditionPref, setConditionPref] = useState<ConditionPref>("auto");
  const [showIncompatible, setShowIncompatible] = useState(false);
  const { products, compatibilityFor, conditionFor } = useBuilderProducts({ active, components, mode, useCase, overrides, query, showIncompatible, sort, conditionPref });
  const activeSelection = components[active];
  const activeMeta = CATEGORY_META[active];
  const selectedCount = Object.values(components).filter(Boolean).length;

  return (
    <section className="min-w-0" aria-label={t("builder.categories")}>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="eyebrow !text-[13px]">{t("builder.choose")}</p>
          <h2 className="mt-1 text-[19px] font-[640] tracking-[-.03em]">{t(activeMeta.labelKey)}</h2>
          <p className="mt-1 max-w-[62ch] text-[13px] leading-relaxed text-muted">{t(activeMeta.descriptionKey)}</p>
        </div>
        {activeSelection && <button type="button" onClick={() => onRemove(active)} className="btn btn-ghost btn-sm !h-8 !text-[13px] text-subtle"><X className="h-3 w-3" />{t("common.remove")}</button>}
      </div>

      <div className="mb-3 flex flex-col gap-2 rounded-xl border border-line bg-[var(--surface)] p-2 ">
        <label className="relative flex-1">
          <span className="sr-only">{t("builder.search")}</span>
          <Search className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" aria-hidden="true" />
          <input aria-label={t("builder.search")} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("builder.search")} className="input !h-8 !border-transparent !bg-[var(--elevated)] !py-1 !ps-8 !text-[15px]" />
        </label>
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="segmented !p-0.5" role="group" aria-label={t("builder.mode")}>
            {(["auto", "new", "used"] as ConditionPref[]).map((pref) => <button key={pref} type="button" className="segmented-item !min-h-7 !px-2 !text-[12px]" data-active={conditionPref === pref} onClick={() => setConditionPref(pref)} aria-pressed={conditionPref === pref}>{pref === "auto" ? t("builder.condition.auto") : t("builder.condition." + pref)}</button>)}
          </div>
          <label>
            <span className="sr-only">{t("builder.sort")}</span>
            <select aria-label={t("builder.sort."+sort)} value={sort} onChange={(event) => setSort(event.target.value as SortMode)} className="select !h-8 !w-auto !py-1 !pe-7 !text-[15px]">
              <option value="recommended">{t("builder.sort.recommended")}</option>
              <option value="priceAsc">{t("builder.sort.priceAsc")}</option>
              <option value="priceDesc">{t("builder.sort.priceDesc")}</option>
              <option value="performance">{t("builder.sort.performance")}</option>
            </select>
          </label>
          <button type="button" onClick={() => setShowIncompatible((value) => !value)} aria-pressed={showIncompatible} className={cn("chip !min-h-7 !px-2 !text-[12px]", showIncompatible && "chip-active")}><Filter className="h-2.5 w-2.5" />{t("builder.filter.showIncompatible")}</button>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-strong)] px-5 py-12 text-center">
          <ListFilter className="mx-auto h-5 w-5 text-subtle" aria-hidden="true" />
          <p className="mt-3 text-[12.5px] font-medium">{t("builder.noProducts")}</p>
          <div className="mt-3 flex justify-center gap-2"><button type="button" className="btn btn-secondary btn-sm" onClick={() => { setQuery(""); setShowIncompatible(true); }}>{t("builder.filter.showIncompatible")}</button><button type="button" className="btn btn-ghost btn-sm" onClick={() => {setQuery("");setShowIncompatible(false);setSort("recommended");setConditionPref("auto")}}>{t("common.reset")}</button></div>
        </div>
      ) : (
        <div className="stagger grid gap-2.5 md:grid-cols-2 2xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} category={active} condition={activeSelection?.productId === product.id ? activeSelection.condition : conditionFor(active)} selected={activeSelection?.productId === product.id}
              overrides={overrides} compatStatus={compatibilityFor(product)}
              onAdd={(productId, condition) => onAdd(active, productId, condition)} onCondition={(condition) => onCondition(active, condition)} onRemove={() => onRemove(active)} />
          ))}
        </div>
      )}
      <p className="mt-3 text-[9px] leading-relaxed text-subtle">{t("builder.choose.desc")}</p>
    </section>
  );
}