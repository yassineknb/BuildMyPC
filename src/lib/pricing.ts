import { CORE_CATEGORIES, getProduct } from "@/lib/catalog";
import { calculatePower, recommendedPsu } from "@/lib/compatibility";
import type { BuildComponentSelection, CategoryId, Confidence, MarketMode, PriceOverride, PricingBreakdown, Product } from "@/lib/types";
import type { Parts } from "@/lib/compatibility";

export type OverridesMap = Record<string, PriceOverride>;

export function effectivePrice(product: Product, condition: "new" | "used", overrides: OverridesMap = {}): number | null {
  const override = overrides[product.id];
  if (override) {
    const value = condition === "new" ? override.newPrice : override.usedPrice;
    if (value !== undefined) return value;
  }
  return condition === "new" ? product.price.newPrice : product.price.usedPrice;
}

export function resolveParts(components: Partial<Record<CategoryId, BuildComponentSelection>>): Parts {
  const parts: Parts = {};
  for (const [category, selection] of Object.entries(components)) {
    if (!selection) continue;
    const product = getProduct(selection.productId);
    if (product) parts[category as CategoryId] = product;
  }
  return parts;
}

export function selectionCondition(selection: BuildComponentSelection | undefined, mode: MarketMode): "new" | "used" {
  if (selection) return selection.condition;
  return mode === "used" ? "used" : "new";
}

const confidenceRank: Record<Confidence, number> = { high: 3, medium: 2, low: 1 };

export function computePricing(
  components: Partial<Record<CategoryId, BuildComponentSelection>>,
  mode: MarketMode,
  overrides: OverridesMap = {},
  budget: number | null = null,
): PricingBreakdown {
  const parts = resolveParts(components);
  let total = 0;
  let newTotal = 0;
  let knownPrices = 0;
  let priceEntries = 0;
  let confidenceScore = 0;
  let oldestCheck: string | null = null;
  let selectedSlots = 0;

  for (const category of CORE_CATEGORIES) {
    const selection = components[category];
    if (selection) {
      selectedSlots += 1;
      const product = getProduct(selection.productId);
      if (!product) { priceEntries += 1; continue; }
      const selectedCondition = selection.condition ?? (mode === "used" ? "used" : "new");
      const value = effectivePrice(product, selectedCondition, overrides);
      const newValue = effectivePrice(product, "new", overrides);
      const usedValue = effectivePrice(product, "used", overrides);
      if (value === null) { priceEntries += 1; continue; }
      total += value;
      knownPrices += 1;
      newTotal += newValue ?? usedValue ?? 0;
      const override = overrides[product.id];
      // A local annotation is not market verification, so it cannot raise confidence.
      confidenceScore += confidenceRank[override ? "low" : product.price.confidence];
      priceEntries += 1;
      const checked = override?.verifiedAt ?? product.price.lastChecked;
      if (!oldestCheck || new Date(checked) < new Date(oldestCheck)) oldestCheck = checked;
    }
  }

  for (const category of ["fans", "monitor", "keyboard", "mouse", "networking"] as CategoryId[]) {
    const selection = components[category];
    if (!selection) continue;
    selectedSlots += 1;
    const product = getProduct(selection.productId);
    if (!product) { priceEntries += 1; continue; }
    const value = effectivePrice(product, selection.condition, overrides);
    if (value === null) { priceEntries += 1; continue; }
    total += value;
    newTotal += effectivePrice(product, "new", overrides) ?? value;
    knownPrices += 1;
    const override = overrides[product.id];
    confidenceScore += confidenceRank[override ? "low" : product.price.confidence];
    priceEntries += 1;
    const checked = override?.verifiedAt ?? product.price.lastChecked;
    if (!oldestCheck || new Date(checked) < new Date(oldestCheck)) oldestCheck = checked;
  }

  const confidence: Confidence =
    priceEntries === 0 ? "low" : confidenceScore / priceEntries >= 2.6 ? "high" : confidenceScore / priceEntries >= 1.7 ? "medium" : "low";

  const powerEstimate = calculatePower(parts);
  const psuRecommendation = recommendedPsu(parts);

  return {
    total, newTotal, usedTotal: total, savingsVsNew: Math.max(0, newTotal - total),
    knownPrices, totalSlots: selectedSlots, confidence, lastChecked: oldestCheck,
    powerEstimate, recommendedPsu: psuRecommendation, budget,
    budgetUsage: budget && budget > 0 ? Math.round((total / budget) * 100) : null,
  };
}

export function priceRangeForSelection(selection: BuildComponentSelection, overrides: OverridesMap = {}) {
  const product = getProduct(selection.productId);
  if (!product) return null;
  const override = overrides[product.id];
  if (override) {
    const value = selection.condition === "new" ? override.newPrice : override.usedPrice;
    return value !== null && value !== undefined ? ([value, value] as [number, number]) : null;
  }
  return selection.condition === "new" ? product.price.newRange : product.price.usedRange;
}

export function totalPriceRange(
  components: Partial<Record<CategoryId, BuildComponentSelection>>,
  overrides: OverridesMap = {},
): { min: number | null; max: number | null; complete: boolean } {
  let min = 0;
  let max = 0;
  let complete = true;
  for (const selection of Object.values(components)) {
    if (!selection) continue;
    const range = priceRangeForSelection(selection, overrides);
    if (!range) { complete = false; continue; }
    min += range[0];
    max += range[1];
  }
  return { min: min || null, max: max || null, complete };
}