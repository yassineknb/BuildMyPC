import { effectivePrice } from "@/lib/pricing";
import type { CategoryId, MarketMode, PriceOverride, Product } from "@/lib/types";

/** Categories where the hybrid mode prefers a used part. */
export const HYBRID_USED_CATEGORIES: CategoryId[] = ["cpu", "gpu", "ram"];

export function preferredCondition(category: CategoryId, mode: MarketMode): "new" | "used" {
  if (mode === "used") return "used";
  if (mode === "hybrid" && HYBRID_USED_CATEGORIES.includes(category)) return "used";
  return "new";
}

/** Resolve the preferred condition, falling back only when its local price is missing. */
export function resolveAvailableCondition(
  product: Product,
  preferred: "new" | "used",
  overrides: Record<string, PriceOverride>,
): "new" | "used" | null {
  if (effectivePrice(product, preferred, overrides) !== null) return preferred;
  const fallback = preferred === "new" ? "used" : "new";
  return effectivePrice(product, fallback, overrides) !== null ? fallback : null;
}

export function availableConditions(product: Product, overrides: Record<string, PriceOverride>): Array<"new" | "used"> {
  return (["new", "used"] as const).filter((condition) => effectivePrice(product, condition, overrides) !== null);
}

// Match the price and availability of the same condition, including in mixed builds.
export function matchCatalogOffer(
  product: Product, mode: MarketMode, filter: "all" | "new" | "used",
  overrides: Record<string, PriceOverride>, ceiling: number, onlyStock: boolean,
  offers: ReadonlyArray<{condition:"new"|"used"; stock:string}>
) {
  const preferred = filter === "all" ? preferredCondition(product.category, mode) : filter;
  const choices: Array<"new" | "used"> = [preferred];
  if (filter === "all") choices.push(preferred === "used" ? "new" : "used");
  for (const condition of choices) {
    const price = effectivePrice(product, condition, overrides);
    if (price === null || (ceiling > 0 && price > ceiling)) continue;
    const stocked = offers.some(o => o.condition === condition && o.stock === "InStock");
    if (!onlyStock || stocked) return { product, condition, price, stocked };
  }
  return null;
}
