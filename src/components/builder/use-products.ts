"use client";

import {matchesPart} from "@/lib/search-parts";
import {stockRank} from "@/lib/market";import {resolveAvailableCondition} from "@/lib/conditions";import {computePricing} from "@/lib/pricing";import {useBuildStore} from "@/lib/store";
import { useMemo } from "react";
import {CORE_CATEGORIES, getProductsByCategory } from "@/lib/catalog";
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
  const budget=useBuildStore(s=>s.current.budget);const other={...components};delete other[active];const left=budget?budget-computePricing(other,mode,overrides,null).total:Infinity;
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
    const cond=(p:Product)=>resolveAvailableCondition(p,condition,overrides)??condition;const cost=(p:Product)=>effectivePrice(p,cond(p),overrides)??Infinity;
 const reserve=CORE_CATEGORIES.filter(k=>k!==active&&!components[k]).reduce((sum,k)=>{const min=Math.min(...getProductsByCategory(k).map(p=>effectivePrice(p,resolveAvailableCondition(p,preferredCondition(k,mode),overrides)??"new",overrides)??Infinity));return sum+(Number.isFinite(min)?min:0)},0);
 const filtered = allProducts.filter((product) => {
      if(conditionPref!=="auto"&&effectivePrice(product,conditionPref,overrides)===null)return false;
      if (term && !matchesPart(searchable(product),term)) return false;
      if (!showIncompatible && !compatibleIds.has(product.id)) return false;
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (sort === "priceAsc" || sort === "priceDesc") {
        const pa=cost(a),pb=cost(b);if(!isFinite(pa)||!isFinite(pb))return pa-pb;
        return sort === "priceAsc" ? pa - pb : pb - pa;
      }
      if (sort === "performance") return score(b) - score(a);
      const ca = compatibleIds.has(a.id) ? 0 : 1;
      const cb = compatibleIds.has(b.id) ? 0 : 1;
      if (ca !== cb) return ca - cb;const room=left-reserve;if(cost(a)>room||cost(b)>room)return cost(a)-cost(b);return stockRank(a.id,cond(a))-stockRank(b.id,cond(b))||score(b)/Math.sqrt(Math.max(1,cost(b)))-score(a)/Math.sqrt(Math.max(1,cost(a)));
    });
  }, [components,left, allProducts, query, showIncompatible, compatibleIds, sort, active, overrides, useCase, conditionPref, mode]);

  const compatibilityFor = (product: Product): "compatible" | "warnings" | "incompatible" | "insufficient" => {
    return analyzeCompatibility({ ...partsWithoutActive, [active]: product } as Parts).status;
  };

  return { products, compatibleIds, partsWithoutActive, conditionFor: (category: CategoryId) => conditionFor(category, mode, conditionPref), compatibilityFor };
}
