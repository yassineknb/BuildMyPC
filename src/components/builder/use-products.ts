"use client";

import { useMemo } from "react";
import { getProductsByCategory } from "@/lib/catalog";
import { analyzeCompatibility, getCompatibleOptions } from "@/lib/compatibility";
import type { Parts } from "@/lib/compatibility";
import { effectivePrice, resolveParts } from "@/lib/pricing";
import { preferredCondition } from "@/lib/conditions";
import { productSuitability } from "@/lib/performance";
import type { BuildComponentSelection, CategoryId, MarketMode, PriceOverride, Product, UseCaseId } from "@/lib/types";

export type SortMode = "recommended" | "priceAsc" | "priceDesc" | "performance";
export type ConditionPref = "auto" | "new" | "used";

function searchable(product: Product): string {
  return (product.name + " " + product.brand + " " + product.generation + " " + JSON.stringify(product.specs)).toLowerCase();
}

export function conditionFor(category: CategoryId, mode: MarketMode, pref: ConditionPref): "new" | "used" {
  if (pref !== "auto") return pref;
  return preferredCondition(category, mode);
}

export function useBuilderProducts(input: {
  active: CategoryId; components: Record<string, BuildComponentSelection | undefined>; mode: MarketMode;
  useCase: UseCaseId | null; overrides: Record<string, PriceOverride>; query: string;
  showIncompatible: boolean; sort: SortMode; conditionPref: ConditionPref;
}) {
  const { active, components, mode, useCase, overrides, query, showIncompatible, sort, conditionPref } = input;
  const allProducts = useMemo(() => getProductsByCategory(active), [active]);
  const partsWithoutActive = useMemo(() => {
    const copy = { ...components };
    delete copy[active];
    return resolveParts(copy);
  }, [components, active]);
  const compatibleIds = useMemo(() => new Set(getCompatibleOptions(active, allProducts, partsWithoutActive).map((product) => product.id)), [active, allProducts, partsWithoutActive]);

  const products = useMemo(() => {
    const term = query.trim().toLowerCase();
    const condition = conditionFor(active, mode, conditionPref);
    const score = (product: Product) => useCase ? productSuitability(product, useCase) : Math.round((product.performance.gaming + product.performance.productivity + product.performance.render) / 3);
    const filtered = allProducts.filter((product) => {
      if (term && !searchable(product).includes(term)) return false;
      if (!showIncompatible && !compatibleIds.has(product.id)) return false;
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (sort === "priceAsc" || sort === "priceDesc") {
        const pa = effectivePrice(a, condition, overrides) ?? Infinity;
        const pb = effectivePrice(b, condition, overrides) ?? Infinity;
        return sort === "priceAsc" ? pa - pb : pb - pa;
      }
      if (sort === "performance") return score(b) - score(a);
      const ca = compatibleIds.has(a.id) ? 0 : 1;
      const cb = compatibleIds.has(b.id) ? 0 : 1;
      if (ca !== cb) return ca - cb;
      return score(b) - score(a);
    });
  }, [allProducts, query, showIncompatible, compatibleIds, sort, active, overrides, useCase, conditionPref, mode]);

  const compatibilityFor = (product: Product): "compatible" | "warnings" | "incompatible" | "insufficient" => {
    return analyzeCompatibility({ ...partsWithoutActive, [active]: product } as Parts).status;
  };

  return { products, compatibleIds, partsWithoutActive, conditionFor: (category: CategoryId) => conditionFor(category, mode, conditionPref), compatibilityFor };
}