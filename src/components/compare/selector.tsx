"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { CORE_CATEGORIES, OPTIONAL_CATEGORIES, getProductsByCategory } from "@/lib/catalog";
import { useI18n, formatMad } from "@/lib/i18n";
import { effectivePrice } from "@/lib/pricing";
import type { CategoryId, PriceOverride } from "@/lib/types";
import { cn } from "@/lib/utils";

const ALL: CategoryId[] = [...CORE_CATEGORIES, ...OPTIONAL_CATEGORIES];

export function CompareSelector({ category, selected, overrides, onCategory, onToggle }: { category: CategoryId; selected: string[]; overrides: Record<string, PriceOverride>; onCategory: (category: CategoryId) => void; onToggle: (id: string) => void }) {
  const { t, locale } = useI18n();
  const [query, setQuery] = useState("");
  const products = getProductsByCategory(category).filter((product) => !query.trim() || (product.name + " " + product.brand).toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="card !p-4">
      <div className="grid gap-2 sm:grid-cols-[190px_1fr]">
        <label><span className="label">{t("compare.category")}</span><select value={category} onChange={(event) => onCategory(event.target.value as CategoryId)} className="select !text-[11px]">{ALL.map((id) => <option key={id} value={id}>{t("category." + id)}</option>)}</select></label>
        <label><span className="label">{t("catalog.search")}</span><div className="relative"><Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("compare.search")} className="input !ps-8 !text-[11px]" /></div></label>
      </div>
      <div className="mt-3 flex items-center justify-between"><p className="text-[10px] font-medium text-muted">{t("compare.select")}</p><p className="text-[9px] text-subtle">{selected.length}/4 · {t("compare.limit")}</p></div>
      <div className="mt-2 grid max-h-72 gap-1 overflow-y-auto pe-1 sm:grid-cols-2">
        {products.map((product) => {
          const active = selected.includes(product.id);
          const disabled = !active && selected.length >= 4;
          return (
            <button key={product.id} type="button" onClick={() => onToggle(product.id)} disabled={disabled} aria-pressed={active}
              className={cn("flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-start transition-colors", active ? "border-[var(--primary)]/50 bg-[var(--primary-soft)]" : "border-line bg-[var(--elevated)]/40 hover:border-[var(--border-strong)]", disabled && "opacity-40")}>
              <span className="min-w-0"><span className="block truncate text-[10.5px] font-medium">{product.name}</span><span className="block text-[8.5px] text-subtle">{product.brand} · {formatMad(effectivePrice(product, "new", overrides) ?? 0, locale)}</span></span>
              <span className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[9px]", active ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]" : "border-[var(--border-strong)]")}>{active ? "✓" : ""}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
