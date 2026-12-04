"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Filter, Search, X } from "lucide-react";
import { PRODUCTS } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { effectivePrice } from "@/lib/pricing";
import { preferredCondition, resolveAvailableCondition } from "@/lib/conditions";
import { productOverallScore } from "@/lib/performance";
import { useBuildStore } from "@/lib/store";
import { CATEGORY_IDS } from "@/lib/types";
import type { CategoryId, Product } from "@/lib/types";
import { CatalogTile } from "./product-tile";
import { CatalogFilters } from "./filters";
import type { ConditionFilter } from "./filters";
import { cn } from "@/lib/utils";

type Sort = "relevant" | "priceAsc" | "priceDesc" | "performance" | "recent";

function haystack(product: Product) {
  return (product.name + " " + product.brand + " " + product.generation + " " + JSON.stringify(product.specs)).toLowerCase();
}

export function CatalogExplorer() {
  const { t, locale, nf } = useI18n();
  const params = useSearchParams();
  const setComponent = useBuildStore((state) => state.setComponent);
  const mode = useBuildStore((state) => state.current.mode);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [brand, setBrand] = useState("all");
  const [condition, setCondition] = useState<ConditionFilter>("all");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<Sort>("relevant");
  const [showFilters, setShowFilters] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const initial = params.get("category");
    if (initial && CATEGORY_IDS.includes(initial as CategoryId)) setCategory(initial as CategoryId);
    if (params.get("mode") === "used") setCondition("used");
    if (params.get("mode") === "new") setCondition("new");
  }, [params]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    const ceiling = Number(maxPrice);
    const filtered = PRODUCTS.filter((product) => {
      if (term && !haystack(product).includes(term)) return false;
      if (category !== "all" && product.category !== category) return false;
      if (brand !== "all" && product.brand !== brand) return false;
      const newPrice = effectivePrice(product, "new", overrides);
      const usedPrice = effectivePrice(product, "used", overrides);
      if (newPrice === null && usedPrice === null) return false;
      if (condition === "new" && newPrice === null) return false;
      if (condition === "used" && usedPrice === null) return false;
      if (ceiling > 0) {
        const preferred = condition === "used" ? "used" : condition === "new" ? "new" : resolveAvailableCondition(product, preferredCondition(product.category, mode), overrides) ?? preferredCondition(product.category, mode);
        const priced = effectivePrice(product, preferred, overrides);
        if ((priced ?? Infinity) > ceiling) return false;
      }
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (sort === "recent") return b.releaseYear - a.releaseYear;
      if (sort === "performance") return productOverallScore(b) - productOverallScore(a);
      if (sort === "priceAsc" || sort === "priceDesc") {
        const conditionFor = (product: Product) => condition === "used" ? "used" : condition === "new" ? "new" : resolveAvailableCondition(product, preferredCondition(product.category, mode), overrides) ?? "new";
        const pa = effectivePrice(a, conditionFor(a), overrides) ?? Infinity;
        const pb = effectivePrice(b, conditionFor(b), overrides) ?? Infinity;
        return sort === "priceAsc" ? pa - pb : pb - pa;
      }
      return (b.performance.gaming + b.performance.productivity) - (a.performance.gaming + a.performance.productivity);
    });
  }, [query, category, brand, condition, maxPrice, sort, overrides, mode]);

  const reset = () => { setQuery(""); setCategory("all"); setBrand("all"); setCondition("all"); setMaxPrice(""); setSort("relevant"); };
  const add = (product: Product) => {
    const requested = condition === "new" || condition === "used" ? condition : preferredCondition(product.category, mode);
    const selected = resolveAvailableCondition(product, requested, overrides);
    if (!selected) return;
    setComponent(product.category, product.id, selected);
    setToast(t("catalog.added", { name: product.name }) + " · " + t("builder.condition." + selected));
  };

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div><p className="eyebrow mb-2">{t("catalog.eyebrow")}</p><h1 className="max-w-[22ch] text-[clamp(28px,4vw,44px)] font-[650] tracking-[-.05em]">{t("catalog.title")}</h1><p className="mt-3 max-w-[70ch] text-[12.5px] leading-relaxed text-muted">{t("catalog.subtitle")}</p></div>
        <span className="badge badge-warning shrink-0">{t("catalog.dataset", { count: nf(PRODUCTS.length) })}</span>
      </div>

      <div className="mb-4 flex flex-col gap-2 rounded-xl border border-line bg-[var(--surface)] p-2 sm:flex-row sm:items-center">
        <label className="relative flex-1"><span className="sr-only">{t("catalog.search")}</span><Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("catalog.search")} className="input !h-10 !border-transparent !bg-[var(--elevated)] !ps-9 !text-[12px]" />{query && <button type="button" onClick={() => setQuery("")} className="absolute end-2 top-1/2 -translate-y-1/2 rounded p-1 text-subtle hover:text-foreground" aria-label={t("common.reset")}><X className="h-3.5 w-3.5" /></button>}</label>
        <div className="flex items-center gap-2"><button type="button" onClick={() => setShowFilters((value) => !value)} className={cn("btn btn-secondary btn-sm lg:hidden", showFilters && "!border-[var(--primary)]/40")} aria-expanded={showFilters}><Filter className="h-3.5 w-3.5" />{t("catalog.filterToggle")}</button><label><span className="sr-only">{t("catalog.sort")}</span><select value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="select !h-10 !w-auto !text-[11px]"><option value="relevant">{t("catalog.sort.relevant")}</option><option value="priceAsc">{t("catalog.sort.priceAsc")}</option><option value="priceDesc">{t("catalog.sort.priceDesc")}</option><option value="performance">{t("catalog.sort.performance")}</option><option value="recent">{t("catalog.sort.recent")}</option></select></label></div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className={cn("lg:sticky lg:top-20 lg:block", showFilters ? "block" : "hidden")}><CatalogFilters category={category} brand={brand} condition={condition} maxPrice={maxPrice} onCategory={setCategory} onBrand={setBrand} onCondition={setCondition} onMaxPrice={setMaxPrice} onReset={reset} /></div>
        <section className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><p className="text-[11px] font-medium text-muted">{t("catalog.results", { count: nf(results.length) })}</p><p className="text-[9.5px] text-subtle">{t("catalog.priceNote")}</p></div>
          {results.length === 0 ? <div className="rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-16 text-center"><Filter className="mx-auto h-6 w-6 text-subtle" /><p className="mt-3 text-[13px] font-medium">{t("catalog.noResults")}</p><button type="button" onClick={reset} className="btn btn-secondary btn-sm mt-4">{t("catalog.reset")}</button></div> : <div className="stagger grid gap-3 md:grid-cols-2 2xl:grid-cols-3">{results.map((product) => <CatalogTile key={product.id} product={product} overrides={overrides} onAdd={add} />)}</div>}
          <p className="mt-4 text-[9px] leading-relaxed text-subtle">{t("catalog.priceNote")}</p>
        </section>
      </div>

      {toast && <div role="status" className="fixed bottom-24 end-4 z-[90] flex max-w-sm items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-[11.5px] shadow-2xl xl:bottom-6"><Check className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" />{toast}</div>}
      <span className="sr-only">{locale}</span>
    </div>
  );
}