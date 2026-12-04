"use client";

import { Check } from "lucide-react";
import { CORE_CATEGORIES, OPTIONAL_CATEGORIES, getProduct } from "@/lib/catalog";
import { useI18n, formatMad } from "@/lib/i18n";
import { effectivePrice } from "@/lib/pricing";
import { CategoryIcon } from "@/components/category-icon";
import type { BuildComponentSelection, CategoryId, PriceOverride } from "@/lib/types";
import { cn } from "@/lib/utils";

interface RailProps {
  active: CategoryId;
  components: Partial<Record<CategoryId, BuildComponentSelection>>;
  overrides: Record<string, PriceOverride>;
  onSelect: (category: CategoryId) => void;
}

export function CategoryRail({ active, components, overrides, onSelect }: RailProps) {
  const { t, locale } = useI18n();
  return (
    <nav aria-label={t("builder.categories")} className="min-w-0 lg:sticky lg:top-20">
      <p className="eyebrow mb-3 hidden px-2 text-[9px] lg:block">{t("builder.categories")}</p>
      <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0">
        {[...CORE_CATEGORIES, ...OPTIONAL_CATEGORIES].map((category) => {
          const selection = components[category];
          const product = selection ? getProduct(selection.productId) : undefined;
          const price = product && selection ? effectivePrice(product, selection.condition, overrides) : null;
          const optional = !CORE_CATEGORIES.includes(category);
          return (
            <button key={category} type="button" onClick={() => onSelect(category)} aria-current={active === category ? "true" : undefined}
              className={cn("group flex shrink-0 items-center gap-2.5 rounded-xl border px-2.5 py-2 text-start transition-all lg:w-full lg:gap-3 lg:border-transparent lg:px-2.5",
                active === category ? "border-[var(--border-strong)] bg-[var(--surface)] shadow-sm lg:border-[var(--border)]" : "border-line bg-[var(--surface)]/50 hover:bg-[var(--surface)] lg:bg-transparent")}>
              <span className={cn("relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border", product ? "border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--success)]" : active === category ? "border-[var(--primary)]/30 bg-[var(--primary-soft)] text-[var(--primary-text)]" : "border-line bg-[var(--elevated)] text-subtle")}>
                <CategoryIcon category={category} className="h-4 w-4" />
                {product && <span className="absolute -end-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[var(--success)] text-[var(--background)]"><Check className="h-2.5 w-2.5" strokeWidth={3} /></span>}
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn("block whitespace-nowrap text-[11.5px] font-medium lg:whitespace-normal", active === category ? "text-foreground" : "text-muted")}>{t("category." + category)}</span>
                <span className="hidden text-[9px] text-subtle lg:block">{product ? price !== null ? formatMad(price, locale) : t("common.priceUnavailable") : optional ? t("common.optional") : t("common.notSelected")}</span>
              </span>
              <span className={cn("hidden h-1.5 w-1.5 shrink-0 rounded-full lg:block", product ? "bg-[var(--success)]" : "bg-transparent")} aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
