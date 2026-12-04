import { CORE_CATEGORIES, OPTIONAL_CATEGORIES, getProduct } from "@/lib/catalog";
import { effectivePrice } from "@/lib/pricing";
import type { BuildComponentSelection, CategoryId, PriceOverride, Product } from "@/lib/types";

export interface PartRow {
  category: CategoryId;
  product: Product;
  condition: "new" | "used";
  price: number | null;
}

export function makePartsList(components: Partial<Record<CategoryId, BuildComponentSelection>>, overrides: Record<string, PriceOverride> = {}): PartRow[] {
  const order: CategoryId[] = [...CORE_CATEGORIES, ...OPTIONAL_CATEGORIES];
  const rows: PartRow[] = [];
  for (const category of order) {
    const selection = components[category];
    if (!selection) continue;
    const product = getProduct(selection.productId);
    if (!product) continue;
    rows.push({ category, product, condition: selection.condition, price: effectivePrice(product, selection.condition, overrides) });
  }
  return rows;
}
