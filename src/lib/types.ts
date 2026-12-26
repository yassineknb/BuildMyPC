export const CATEGORY_IDS = [
  "cpu", "gpu", "motherboard", "ram", "storage", "cooler", "psu", "case",
  "fans", "monitor", "keyboard", "mouse", "networking",
] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];
export type Condition = "new" | "used";
export type MarketMode = "new" | "used" | "hybrid";
export type Confidence = "high" | "medium" | "low";
export const USE_CASE_IDS = [
  "office", "budget-gaming", "competitive-gaming", "gaming-1080p", "gaming-1440p",
  "gaming-4k", "programming", "data-science", "machine-learning", "deep-learning",
  "local-llm", "cloud-virtualization", "video-editing", "3d-modeling", "cad-engineering",
  "workstation", "streaming",
] as const;
export type UseCaseId = (typeof USE_CASE_IDS)[number];
export const CITIES = ["Casablanca","Rabat","Marrakech","Tanger","Fès","Meknès","Agadir","Oujda","Kénitra","Tétouan","Salé","Autre / National"] as const;
export type City = (typeof CITIES)[number];

export interface PricePoint { date: string; newPrice: number | null; usedPrice: number | null; kind: "demo-series"; }
export interface PriceInfo {
  newPrice: number | null; usedPrice: number | null;
  newRange: [number, number] | null; usedRange: [number, number] | null;
  currency: "MAD"; confidence: Confidence; lastChecked: string; sampleSize: number;
  sourceId: string; priceType: "listing" | "demo-estimate"; history: PricePoint[];
}
export interface CpuSpecs { socket: string; cores: number; threads: number; baseClockGhz: number; boostClockGhz: number; tdp: number; integratedGraphics: boolean; unlocked: boolean; memorySupport: Array<"DDR4" | "DDR5">; }
export interface GpuSpecs { vramGb: number; memoryType: string; lengthMm: number; tdp: number; recommendedPsu: number; powerConnectors: string; pcie: string; rayTracing: boolean; aiAcceleration: "CUDA" | "ROCm" | "none"; }
export type FormFactor = "ATX" | "mATX" | "ITX";
export interface MotherboardSpecs { socket: string; chipset: string; formFactor: FormFactor; memoryType: "DDR4" | "DDR5"; memorySlots: number; maxMemoryGb: number; m2Slots: number; sataPorts: number; pcieVersion: string; wifi: string | null; biosNote: string; }
export interface RamSpecs { type: "DDR4" | "DDR5"; capacityGb: number; modules: number; speedMts: number; casLatency: number; heightMm: number; }
export interface StorageSpecs { kind: "nvme" | "sata-ssd" | "hdd"; capacityGb: number; interface: string; formFactor: string; pcieGen: number | null; readMbps: number; writeMbps: number; dram: boolean; }
export interface PsuSpecs { wattage: number; efficiency: string; modular: string; lengthMm: number; pcie8Pin: number; twelveVhpwr: boolean; }
export interface CaseSpecs { formFactors: FormFactor[]; maxGpuLengthMm: number; maxCoolerHeightMm: number; includedFans: number; maxFans: number; maxRadiatorMm: number; }
export interface CoolerSpecs { type: "air" | "aio"; heightMm: number; radiatorMm: number | null; sockets: string[]; tdpRating: number; }
export interface FanSpecs { sizeMm: number; count: number; airflowCfm: number; }
export interface MonitorSpecs { sizeInch: number; resolution: string; refreshHz: number; panel: string; responseMs: number; }
export interface PeripheralSpecs { connection: string; layout?: string; switches?: string; dpi?: number; wifiStandard?: string; speedMbps?: number; }
export interface ProductSpecs { cpu?: CpuSpecs; gpu?: GpuSpecs; motherboard?: MotherboardSpecs; ram?: RamSpecs; storage?: StorageSpecs; psu?: PsuSpecs; case?: CaseSpecs; cooler?: CoolerSpecs; fans?: FanSpecs; monitor?: MonitorSpecs; keyboard?: PeripheralSpecs; mouse?: PeripheralSpecs; networking?: PeripheralSpecs; }
export interface PerformanceScores { gaming: number; productivity: number; multitasking: number; ai: number; video: number; render: number; upgrade: number; }
export interface Product {
  id: string; slug: string; name: string; brand: string; category: CategoryId; generation: string;
  releaseYear: number; tagline: string; description: string; highlights: string[]; specs: ProductSpecs;
  detailSpecs: Array<{ label: string; value: string }>; price: PriceInfo; performance: PerformanceScores;
  power: { tdp: number; loadEstimate: number }; warrantyMonths: number | null;
  availability: "listed" | "demo-range" | "unavailable"; useCases: UseCaseId[]; color: string;
}
export interface DataSource { id: string; name: string; type: "retail" | "marketplace" | "community" | "reference"; status: "demo" | "not-connected" | "manual-only" | "needs-review"; method: string; cadence: string; note: string; }
export interface BuildSelection { [category: string]: string | null; }
export type BuildConditions = Partial<Record<CategoryId, Condition>>;
export interface BuildComponentSelection { productId: string; condition: Condition; }
export interface Build { id: string; name: string; components: Record<string, BuildComponentSelection | undefined>; mode: MarketMode; createdAt: string; updatedAt: string; public: boolean; note?: string; budget?: number | null; useCase?: UseCaseId | null; }
export type SavedBuild = Build;
export interface SelectedBuild { components: Partial<Record<CategoryId, BuildComponentSelection>>; mode: MarketMode; }
export interface PriceOverride { productId: string; newPrice?: number | null; usedPrice?: number | null; verifiedAt: string; status: "verified" | "flagged" | "pending"; note?: string; }
export type Severity = "error" | "warning" | "info";
export interface CompatibilityIssue { id: string; code: string; severity: Severity; category: CategoryId | "system"; params?: Record<string, string | number>; }
export interface CompatibilityResult { status: "compatible" | "warnings" | "incompatible" | "insufficient"; score: number; issues: CompatibilityIssue[]; }
export interface PricingBreakdown { total: number; newTotal: number; usedTotal: number; savingsVsNew: number; knownPrices: number; totalSlots: number; confidence: Confidence; lastChecked: string | null; powerEstimate: number; recommendedPsu: number; budget: number | null; budgetUsage: number | null; }
