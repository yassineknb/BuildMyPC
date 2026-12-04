import type { CategoryId, Product } from "@/lib/types";
import { CPUS } from "./data/products";
import { AMD_CPUS } from "./data/cpus-amd";
import { GPUS_A } from "./data/gpus-a";
import { GPUS_B } from "./data/gpus-b";
import { MOTHERBOARDS } from "./data/boards";
import { RAM } from "./data/ram";
import { STORAGE } from "./data/storage";
import { PSUS } from "./data/psu";
import { CASES } from "./data/cases";
import { COOLERS, FANS } from "./data/cooling";
import { MONITORS } from "./data/monitors";
import { KEYBOARDS, MICE, NETWORKING } from "./data/peripherals";

export const PRODUCTS: Product[] = [
  ...CPUS, ...AMD_CPUS, ...GPUS_A, ...GPUS_B,
  ...MOTHERBOARDS, ...RAM, ...STORAGE, ...PSUS, ...CASES,
  ...COOLERS, ...FANS, ...MONITORS, ...KEYBOARDS, ...MICE, ...NETWORKING,
];

export const CORE_CATEGORIES: CategoryId[] = [
  "cpu", "motherboard", "ram", "gpu", "storage", "cooler", "psu", "case",
];

export const OPTIONAL_CATEGORIES: CategoryId[] = ["fans", "monitor", "keyboard", "mouse", "networking"];

export const CATEGORY_META: Record<CategoryId, { labelKey: string; shortKey: string; required: boolean; order: number; descriptionKey: string }> = {
  cpu: { labelKey: "category.cpu", shortKey: "category.cpu.short", required: true, order: 1, descriptionKey: "category.cpu.desc" },
  motherboard: { labelKey: "category.motherboard", shortKey: "category.motherboard.short", required: true, order: 2, descriptionKey: "category.motherboard.desc" },
  ram: { labelKey: "category.ram", shortKey: "category.ram.short", required: true, order: 3, descriptionKey: "category.ram.desc" },
  gpu: { labelKey: "category.gpu", shortKey: "category.gpu.short", required: true, order: 4, descriptionKey: "category.gpu.desc" },
  storage: { labelKey: "category.storage", shortKey: "category.storage.short", required: true, order: 5, descriptionKey: "category.storage.desc" },
  cooler: { labelKey: "category.cooler", shortKey: "category.cooler.short", required: true, order: 6, descriptionKey: "category.cooler.desc" },
  psu: { labelKey: "category.psu", shortKey: "category.psu.short", required: true, order: 7, descriptionKey: "category.psu.desc" },
  case: { labelKey: "category.case", shortKey: "category.case.short", required: true, order: 8, descriptionKey: "category.case.desc" },
  fans: { labelKey: "category.fans", shortKey: "category.fans.short", required: false, order: 9, descriptionKey: "category.fans.desc" },
  monitor: { labelKey: "category.monitor", shortKey: "category.monitor.short", required: false, order: 10, descriptionKey: "category.monitor.desc" },
  keyboard: { labelKey: "category.keyboard", shortKey: "category.keyboard.short", required: false, order: 11, descriptionKey: "category.keyboard.desc" },
  mouse: { labelKey: "category.mouse", shortKey: "category.mouse.short", required: false, order: 12, descriptionKey: "category.mouse.desc" },
  networking: { labelKey: "category.networking", shortKey: "category.networking.short", required: false, order: 13, descriptionKey: "category.networking.desc" },
};

export const getProduct = (id: string | null | undefined): Product | undefined =>
  id ? PRODUCTS.find((product) => product.id === id) : undefined;

export const getProductsByCategory = (category: CategoryId): Product[] =>
  PRODUCTS.filter((product) => product.category === category);

export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((product) => product.slug === slug);

export const getBrands = (): string[] =>
  Array.from(new Set(PRODUCTS.map((product) => product.brand))).sort();

export function priceOf(product: Product, condition: "new" | "used"): number | null {
  return condition === "new" ? product.price.newPrice : product.price.usedPrice;
}
