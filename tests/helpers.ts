import { getProduct } from "../src/lib/catalog";
import type { Build, BuildComponentSelection, CategoryId, Product } from "../src/lib/types";

export function must(id: string): Product {
  const product = getProduct(id);
  if (!product) throw new Error("Missing fixture product: " + id);
  return product;
}

export function selection(id: string, condition: "new" | "used" = "new"): BuildComponentSelection {
  return { productId: id, condition };
}

export const FIXTURE_IDS = ["cpu-i5-12400f", "mb-b760m-d4", "ram-16-ddr4", "gpu-rtx-4060", "ssd-p3plus-1tb", "psu-mag650", "case-4000d", "cool-ak400"];

export function fixtureComponents(): Record<string, BuildComponentSelection> {
  return {
    cpu: selection("cpu-i5-12400f"), gpu: selection("gpu-rtx-4060"), motherboard: selection("mb-b760m-d4"),
    ram: selection("ram-16-ddr4"), storage: selection("ssd-p3plus-1tb"), psu: selection("psu-mag650"),
    case: selection("case-4000d"), cooler: selection("cool-ak400"),
  };
}

export function fixtureParts() {
  const components = fixtureComponents();
  return Object.fromEntries(Object.entries(components).map(([category, value]) => [category, must(value.productId)])) as Partial<Record<CategoryId, Product>>;
}

export function fixtureBuild(overrides: Partial<Build> = {}): Build {
  const now = "2026-01-10T10:00:00.000Z";
  return { id: "test-build", name: "Build test", components: fixtureComponents(), mode: "new", createdAt: now, updatedAt: now, public: false, budget: 20000, useCase: "gaming-1080p", ...overrides };
}
