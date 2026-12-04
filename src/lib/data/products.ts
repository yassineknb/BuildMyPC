import type { DataSource, PriceInfo, Product } from "@/lib/types";

const CHECKED = "2026-11-20";
const MONTHS = ["2026-06-01", "2026-07-01", "2026-08-01", "2026-09-01", "2026-10-01", "2026-11-01"];
const CURVE = [1.035, 1.025, 1.012, 0.994, 0.985, 1];

function demoPrice(newPrice: number | null, usedPrice: number | null, confidence: PriceInfo["confidence"] = "low"): PriceInfo {
  const newRange: [number, number] | null = newPrice ? [Math.round(newPrice * 0.93 / 10) * 10, Math.round(newPrice * 1.08 / 10) * 10] : null;
  const usedRange: [number, number] | null = usedPrice ? [Math.round(usedPrice * 0.86 / 10) * 10, Math.round(usedPrice * 1.12 / 10) * 10] : null;
  return {
    newPrice, usedPrice, newRange, usedRange, currency: "MAD", confidence,
    lastChecked: CHECKED, sampleSize: 0, sourceId: "demo-reference", priceType: "demo-estimate",
    history: MONTHS.map((date, i) => ({
      date,
      newPrice: newPrice ? Math.round(newPrice * CURVE[i] / 10) * 10 : null,
      usedPrice: usedPrice ? Math.round(usedPrice * CURVE[i] / 5) * 5 : null,
      kind: "demo-series" as const,
    })),
  };
}

export type ProductSeed = Omit<Product, "price" | "availability" | "color"> & {
  price: [number | null, number | null];
  color?: string;
};

export function make(seed: ProductSeed): Product {
  const colors: Record<string, string> = {
    cpu: "#818CF8", gpu: "#22D3EE", motherboard: "#A78BFA", ram: "#34D399",
    storage: "#FBBF24", cooler: "#60A5FA", psu: "#F87171", case: "#94A3B8",
    fans: "#2DD4BF", monitor: "#F472B6", keyboard: "#C084FC", mouse: "#FB7185", networking: "#38BDF8",
  };
  return { ...seed, price: demoPrice(seed.price[0], seed.price[1]), availability: "demo-range", color: seed.color ?? colors[seed.category] ?? "#818CF8" };
}

export const DEMO_REFERENCE_SOURCE = {
  id: "demo-reference", name: "BuildMyPC reference dataset", type: "reference" as const, status: "demo" as const,
  method: "Curated demonstration price bands. Not live listings.", cadence: "Manual seed — v0.1",
  note: "All prices are clearly labelled demonstration estimates in MAD. They must be replaced by verified observations before being presented as market quotes.",
};

export const DATA_SOURCES: DataSource[] = [
  DEMO_REFERENCE_SOURCE,
  { id: "retail-feed", name: "Authorized retailer feeds", type: "retail", status: "not-connected", method: "Partner CSV / JSON feed or official API only", cadence: "Daily planned", note: "No commercial feed is configured. Onboarding requires written retailer permission and a stable product mapping." },
  { id: "avito-manual", name: "Avito Maroc — manual observations", type: "marketplace", status: "manual-only", method: "Human-reviewed public listing import; no scraping", cadence: "Weekly planned", note: "Subject to Avito terms and robots policy. Only manually entered, permission-compatible listing data may be imported." },
  { id: "community", name: "Verified community observations", type: "community", status: "needs-review", method: "Moderated receipt or listing submission", cadence: "Continuous", note: "Submissions require owner review, duplicate checks and source evidence before they can influence displayed prices." },
];

export const cpu = (p: Omit<ProductSeed, "category">): Product => make({ ...p, category: "cpu" });
export const gpu = (p: Omit<ProductSeed, "category">): Product => make({ ...p, category: "gpu" });
export const mb = (p: Omit<ProductSeed, "category">): Product => make({ ...p, category: "motherboard" });
export const ram = (p: Omit<ProductSeed, "category">): Product => make({ ...p, category: "ram" });
export const storage = (p: Omit<ProductSeed, "category">): Product => make({ ...p, category: "storage" });
export const psu = (p: Omit<ProductSeed, "category">): Product => make({ ...p, category: "psu" });
export const pcCase = (p: Omit<ProductSeed, "category">): Product => make({ ...p, category: "case" });
export const cooler = (p: Omit<ProductSeed, "category">): Product => make({ ...p, category: "cooler" });
export const fan = (p: Omit<ProductSeed, "category">): Product => make({ ...p, category: "fans" });
export const monitor = (p: Omit<ProductSeed, "category">): Product => make({ ...p, category: "monitor" });
export const peripheral = (category: "keyboard" | "mouse" | "networking") => (p: Omit<ProductSeed, "category">): Product => make({ ...p, category });
export const CPUS: Product[] = [
  cpu({
    id: "cpu-i3-14100f", slug: "intel-core-i3-14100f", name: "Intel Core i3-14100F", brand: "Intel", generation: "Raptor Lake Refresh", releaseYear: 2024,
    tagline: "The dependable entry point for every-day builds.", description: "A four-core Raptor Lake refresh CPU for office work, light creation and 1080p gaming with a dedicated GPU. It is efficient and easy to cool, but threaded workloads are limited.",
    highlights: ["4 cores / 8 threads", "No integrated graphics", "Excellent idle efficiency"],
    specs: { cpu: { socket: "LGA1700", cores: 4, threads: 8, baseClockGhz: 3.5, boostClockGhz: 4.7, tdp: 58, integratedGraphics: false, unlocked: false, memorySupport: ["DDR4", "DDR5"] } },
    detailSpecs: [{ label: "Socket", value: "LGA1700" }, { label: "Cores / threads", value: "4 / 8" }, { label: "Boost clock", value: "4.7 GHz" }, { label: "L3 cache", value: "12 MB" }, { label: "Base power", value: "58 W" }, { label: "Included cooler", value: "Yes" }],
    price: [1150, 720], performance: { gaming: 43, productivity: 41, multitasking: 33, ai: 18, video: 36, render: 29, upgrade: 38 },
    power: { tdp: 58, loadEstimate: 82 }, warrantyMonths: 24, useCases: ["office", "budget-gaming", "programming", "gaming-1080p"],
  }),
  cpu({
    id: "cpu-i5-12400f", slug: "intel-core-i5-12400f", name: "Intel Core i5-12400F", brand: "Intel", generation: "Alder Lake", releaseYear: 2022,
    tagline: "The value six-core that still makes sense.", description: "Six performance cores, low power draw and strong gaming value. A mature LGA1700 option for budget builds where every dirham matters.",
    highlights: ["6 cores / 12 threads", "Great price-to-performance", "No integrated graphics"],
    specs: { cpu: { socket: "LGA1700", cores: 6, threads: 12, baseClockGhz: 2.5, boostClockGhz: 4.4, tdp: 65, integratedGraphics: false, unlocked: false, memorySupport: ["DDR4", "DDR5"] } },
    detailSpecs: [{ label: "Socket", value: "LGA1700" }, { label: "Cores / threads", value: "6 / 12" }, { label: "Boost clock", value: "4.4 GHz" }, { label: "L3 cache", value: "18 MB" }, { label: "Base power", value: "65 W" }, { label: "Included cooler", value: "Yes" }],
    price: [1350, 850], performance: { gaming: 52, productivity: 53, multitasking: 44, ai: 24, video: 50, render: 41, upgrade: 48 },
    power: { tdp: 65, loadEstimate: 92 }, warrantyMonths: 24, useCases: ["office", "budget-gaming", "programming", "gaming-1080p", "video-editing"],
  }),
  cpu({
    id: "cpu-i5-14400f", slug: "intel-core-i5-14400f", name: "Intel Core i5-14400F", brand: "Intel", generation: "Raptor Lake Refresh", releaseYear: 2024,
    tagline: "Six performance cores, four efficiency cores, zero fuss.", description: "A balanced 10-core CPU for gaming, coding and hobby creation. The extra efficiency cores help background tasks without a large power penalty.",
    highlights: ["10 cores / 16 threads", "DDR4 or DDR5 platform", "Strong 1080p pairing"],
    specs: { cpu: { socket: "LGA1700", cores: 10, threads: 16, baseClockGhz: 2.5, boostClockGhz: 4.7, tdp: 65, integratedGraphics: false, unlocked: false, memorySupport: ["DDR4", "DDR5"] } },
    detailSpecs: [{ label: "Socket", value: "LGA1700" }, { label: "Cores / threads", value: "10 / 16" }, { label: "Boost clock", value: "4.7 GHz" }, { label: "L3 cache", value: "20 MB" }, { label: "Base power", value: "65 W" }, { label: "Included cooler", value: "Yes" }],
    price: [1780, 1180], performance: { gaming: 58, productivity: 61, multitasking: 55, ai: 30, video: 58, render: 50, upgrade: 54 },
    power: { tdp: 65, loadEstimate: 118 }, warrantyMonths: 24, useCases: ["budget-gaming", "programming", "gaming-1080p", "gaming-1440p", "video-editing", "data-science"],
  }),
  cpu({
    id: "cpu-i5-14600kf", slug: "intel-core-i5-14600kf", name: "Intel Core i5-14600KF", brand: "Intel", generation: "Raptor Lake Refresh", releaseYear: 2023,
    tagline: "A high-clock workhorse with room to tune.", description: "Unlocked 14-core performance for high-refresh gaming and heavier productivity. It needs a capable air cooler or AIO and a well-ventilated case.",
    highlights: ["14 cores / 20 threads", "Unlocked multiplier", "Requires discrete graphics"],
    specs: { cpu: { socket: "LGA1700", cores: 14, threads: 20, baseClockGhz: 3.5, boostClockGhz: 5.3, tdp: 181, integratedGraphics: false, unlocked: true, memorySupport: ["DDR4", "DDR5"] } },
    detailSpecs: [{ label: "Socket", value: "LGA1700" }, { label: "Cores / threads", value: "14 / 20" }, { label: "Boost clock", value: "5.3 GHz" }, { label: "L3 cache", value: "24 MB" }, { label: "Max turbo power", value: "181 W" }, { label: "Included cooler", value: "No" }],
    price: [2650, 1950], performance: { gaming: 72, productivity: 76, multitasking: 72, ai: 42, video: 75, render: 68, upgrade: 61 },
    power: { tdp: 181, loadEstimate: 215 }, warrantyMonths: 36, useCases: ["gaming-1440p", "gaming-4k", "programming", "video-editing", "3d-modeling", "workstation"],
  }),
  cpu({
    id: "cpu-i7-14700k", slug: "intel-core-i7-14700k", name: "Intel Core i7-14700K", brand: "Intel", generation: "Raptor Lake Refresh", releaseYear: 2023,
    tagline: "Hybrid muscle for creators and demanding gamers.", description: "A 20-core hybrid desktop CPU with excellent creative throughput. It runs hot under sustained loads and is only worthwhile with strong cooling and a premium motherboard.",
    highlights: ["20 cores / 28 threads", "Fast Quick Sync media engine", "High sustained power draw"],
    specs: { cpu: { socket: "LGA1700", cores: 20, threads: 28, baseClockGhz: 3.4, boostClockGhz: 5.6, tdp: 253, integratedGraphics: true, unlocked: true, memorySupport: ["DDR4", "DDR5"] } },
    detailSpecs: [{ label: "Socket", value: "LGA1700" }, { label: "Cores / threads", value: "20 / 28" }, { label: "Boost clock", value: "5.6 GHz" }, { label: "L3 cache", value: "33 MB" }, { label: "Max turbo power", value: "253 W" }, { label: "Included cooler", value: "No" }],
    price: [4050, 3200], performance: { gaming: 78, productivity: 89, multitasking: 86, ai: 50, video: 88, render: 82, upgrade: 64 },
    power: { tdp: 253, loadEstimate: 285 }, warrantyMonths: 36, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "3d-modeling", "cad-engineering", "workstation", "streaming"],
  }),
];
