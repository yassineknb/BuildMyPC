"use client";

import { SlidersHorizontal } from "lucide-react";
import { CORE_CATEGORIES, OPTIONAL_CATEGORIES, getBrands, getProductsByCategory } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import type { CategoryId } from "@/lib/types";

export type ConditionFilter = "all" | "new" | "used";
const ALL_CATEGORIES: CategoryId[] = [...CORE_CATEGORIES, ...OPTIONAL_CATEGORIES];
const BRANDS = getBrands();

interface Props {
  category: CategoryId | "all"; brand: string; condition: ConditionFilter; maxPrice: string;
  onCategory: (value: CategoryId | "all") => void; onBrand: (value: string) => void;
  onCondition: (value: ConditionFilter) => void; onMaxPrice: (value: string) => void; onReset: () => void;
}

export function CatalogFilters({ category, brand, condition, maxPrice, onCategory, onBrand, onCondition, onMaxPrice, onReset }: Props) {
  const { t } = useI18n();
  return (
    <aside className="card !p-4">
      <div className="mb-4 flex items-center justify-between"><h2 className="text-[13px] font-[640] tracking-[-.02em]"><SlidersHorizontal className="me-1.5 inline h-3.5 w-3.5" />{t("catalog.filterToggle")}</h2><button type="button" onClick={onReset} className="text-[9.5px] font-medium text-subtle hover:text-foreground">{t("catalog.reset")}</button></div>
      <div className="space-y-3.5">
        <label className="block"><span className="label">{t("catalog.category")}</span><select value={category} onChange={(event) => onCategory(event.target.value as CategoryId | "all")} className="select !text-[15px]"><option value="all">{t("catalog.allCategories")}</option>{ALL_CATEGORIES.map((id) => <option key={id} value={id}>{t("category." + id)} ({getProductsByCategory(id).length})</option>)}</select></label>
        <label className="block"><span className="label">{t("catalog.brand")}</span><select value={brand} onChange={(event) => onBrand(event.target.value)} className="select !text-[15px]"><option value="all">{t("catalog.allBrands")}</option>{BRANDS.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
        <div><span className="label">{t("catalog.condition")}</span><div className="segmented !flex !w-full"><button type="button" className="segmented-item !min-h-9 !flex-1 !px-1 !text-[13px]" data-active={condition === "all"} onClick={() => onCondition("all")} aria-pressed={condition === "all"}>{t("catalog.allConditions")}</button><button type="button" className="segmented-item !min-h-9 !flex-1 !px-1 !text-[13px]" data-active={condition === "new"} onClick={() => onCondition("new")} aria-pressed={condition === "new"}>{t("catalog.newOnly")}</button><button type="button" className="segmented-item !min-h-9 !flex-1 !px-1 !text-[13px]" data-active={condition === "used"} onClick={() => onCondition("used")} aria-pressed={condition === "used"}>{t("catalog.usedOnly")}</button></div></div>
        <label className="block"><span className="label">{t("catalog.maxPrice")}</span><input type="number" min={0} step={1} value={maxPrice} onChange={(event) => onMaxPrice(event.target.value)} placeholder={t("catalog.anyPrice")} className="input !text-[15px] tabular-nums" /></label>
      </div>
      {condition === "used" && <p className="mt-3 border-t border-line pt-3 text-[9px] leading-relaxed text-subtle">{t("catalog.usedHint")}</p>}
    </aside>
  );
}
