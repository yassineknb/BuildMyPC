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
