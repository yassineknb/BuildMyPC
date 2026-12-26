import { CORE_CATEGORIES, OPTIONAL_CATEGORIES, getProduct } from "@/lib/catalog";
import { effectivePrice } from "@/lib/pricing";
import type { Build, BuildComponentSelection, CategoryId, PriceOverride, Product } from "@/lib/types";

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

export function isSavedBuild(current: Build, saved: Build[]) {
  const copy = saved.find(b => b.id === current.id);
  if (!copy || current.name !== copy.name || current.mode !== copy.mode ||
      current.budget !== copy.budget || current.useCase !== copy.useCase ||
      current.note !== copy.note) return false;
  return [...CORE_CATEGORIES, ...OPTIONAL_CATEGORIES].every(k =>
    current.components[k]?.productId === copy.components[k]?.productId &&
    current.components[k]?.condition === copy.components[k]?.condition);
}

export function progressFor(build: Build) {
  const selected = (key:CategoryId) => !!getProduct(build.components[key]?.productId);
  return { required:CORE_CATEGORIES.length, chosen:CORE_CATEGORIES.filter(selected).length,
    extras:OPTIONAL_CATEGORIES.filter(selected).length, next:CORE_CATEGORIES.find(k=>!selected(k)) };
}
