import { soldOut, stockRank } from "./market";
import { getProductsByCategory, getProduct } from "@/lib/catalog";
import { analyzeCompatibility, recommendedPsu } from "@/lib/compatibility";
import { buildPerformance, performanceForUseCase } from "@/lib/performance";
import { computePricing, effectivePrice } from "@/lib/pricing";
import type { BuildComponentSelection, CategoryId, CompatibilityResult, MarketMode, PriceOverride, PricingBreakdown, Product, UseCaseId } from "@/lib/types";
import type { BuildPerformance } from "@/lib/performance";

export type SmartStrategy = "performance" | "value" | "reliability";
export type GpuBrand = "any" | "NVIDIA" | "AMD";
export type CpuBrand = "any" | "Intel" | "AMD";
export type TargetResolution = "1080p" | "1440p" | "4k" | "none";

export interface SmartBuildInput {
  budget: number;
  useCase: UseCaseId;
  mode: MarketMode;
  cpuBrand: CpuBrand;
  gpuBrand: GpuBrand;
  resolution: TargetResolution;
  includePeripherals: boolean;
  /** Local, explicitly unverified price annotations. */
  overrides?: Record<string, PriceOverride>;
}

export interface SmartConfig {
  key: string;
  strategy: SmartStrategy;
  components: Partial<Record<CategoryId, BuildComponentSelection>>;
  total: number;
  pricing: PricingBreakdown;
  compatibility: CompatibilityResult;
  performance: BuildPerformance;
  useCaseScore: number;
  valueScore: number;
  /** A bounded 0–100 presentation of value for money, not a benchmark. */
  efficiencyScore: number;
  reasons: Partial<Record<CategoryId, string>>;
}

export interface SmartBuildResult {
  configs: SmartConfig[];
  minimumBudget: number | null;
  limited: boolean;
  budget: number;
  useCase: UseCaseId;
}

const ALL = "any";

function conditionFor(mode: MarketMode, category: CategoryId, product: Product): "new" | "used" {
  if (mode === "new") return "new";
  if (mode === "used") return "used";
  if (["cpu","gpu","ram"].includes(category) && product.price.usedPrice !== null && !soldOut(product.id,"used") && soldOut(product.id,"new")) return "used";
  return !soldOut(product.id,"used") && product.price.usedPrice !== null && (product.price.newPrice===null||product.price.usedPrice<product.price.newPrice) && ["cpu", "gpu", "ram"].includes(category) ? "used" : "new";
}

function candidates(category: CategoryId, mode: MarketMode, brand?: string, overrides: Record<string, PriceOverride> = {}): Product[] {
  return getProductsByCategory(category).filter((product) => {
    if (brand && brand !== ALL && product.brand !== brand) return false;
    const condition = conditionFor(mode,category,product);
    return !soldOut(product.id,condition) && effectivePrice(product,condition,overrides)!==null;
  });
}

function costOf(product: Product, mode: MarketMode, category: CategoryId, overrides: Record<string, PriceOverride> = {}): number {
  return effectivePrice(product, conditionFor(mode, category, product), overrides) ?? Number.POSITIVE_INFINITY;
}

function pick<T>(items: T[], compare: (a: T, b: T) => number, count = 1): T[] {
  return [...items].sort(compare).slice(0, count);
}

function chosen(product: Product, category: CategoryId, mode: MarketMode): BuildComponentSelection {
  return { productId: product.id, condition: conditionFor(mode, category, product) };
}

function memoryTarget(useCase: UseCaseId, budget: number, strategy: SmartStrategy): number {
  let target = 16;
  if (["video-editing", "3d-modeling", "programming", "data-science", "machine-learning", "cad-engineering"].includes(useCase)) target = 32;
  if (["deep-learning", "local-llm", "workstation", "cloud-virtualization"].includes(useCase)) target = 64;
  if (strategy === "reliability") target = Math.max(target, 32);
  if (budget < 5500 || (useCase==="programming" && strategy==="value" && budget<13000)) target = 16;
  if (budget < 8000 && target === 64) target = 32;
  return target;
}

function storageTarget(useCase: UseCaseId): number {
  if (["video-editing", "3d-modeling", "deep-learning", "local-llm", "workstation"].includes(useCase)) return 2000;
  return 1000;
}

function assemble(cpu: Product, gpu: Product, input: SmartBuildInput, strategy: SmartStrategy, preferStock = false): SmartConfig | null {
  const cpuSpec = cpu.specs.cpu;
  const gpuSpec = gpu.specs.gpu;
  if (!cpuSpec || !gpuSpec) return null;

  const overrides = input.overrides ?? {};
  const rank = (p: Product) => preferStock ? stockRank(p.id, conditionFor(input.mode, p.category, p)) : 0;
  const cheapFirst = (a: Product, b: Product) => rank(a) - rank(b) || costOf(a, input.mode, a.category, overrides) - costOf(b, input.mode, b.category, overrides);
  const boardCandidates = candidates("motherboard", input.mode, undefined, overrides).filter((board) => {
    const spec = board.specs.motherboard;
    return Boolean(spec && spec.socket === cpuSpec.socket && cpuSpec.memorySupport.includes(spec.memoryType));
  });
  if (boardCandidates.length === 0) return null;
  const board = strategy !== "reliability"
    ? pick(boardCandidates, cheapFirst)[0]
    : pick(boardCandidates, (a, b) => b.performance.upgrade - a.performance.upgrade || cheapFirst(a, b))[0];
  const boardSpec = board.specs.motherboard;
  if (!boardSpec) return null;

  const targetRam = memoryTarget(input.useCase, input.budget, strategy);
  const ramCandidates = candidates("ram", input.mode, undefined, overrides).filter((memory) => {
    const spec = memory.specs.ram;
    return Boolean(spec && spec.type === boardSpec.memoryType && spec.capacityGb >= targetRam && spec.modules <= boardSpec.memorySlots && spec.capacityGb <= boardSpec.maxMemoryGb);
  });
  if (ramCandidates.length === 0) return null;
  const ram = strategy !== "reliability"
    ? pick(ramCandidates, cheapFirst)[0]
    : pick(ramCandidates, (a, b) => b.performance.multitasking - a.performance.multitasking || cheapFirst(a, b))[0];

  const targetStorage = storageTarget(input.useCase);
  const drives=candidates("storage",input.mode,undefined,overrides).filter(d=>d.specs.storage?.kind!=="hdd");const roomy=drives.filter(d=>(d.specs.storage?.capacityGb??0)>=targetStorage);const storageCandidates=strategy==="value"&&input.budget<10000?drives:roomy.length?roomy:drives;
  if (storageCandidates.length === 0) return null;
  const storage = strategy !== "reliability"
    ? pick(storageCandidates, cheapFirst)[0]
    : pick(storageCandidates, (a, b) => b.performance.productivity - a.performance.productivity || cheapFirst(a, b))[0];

  const coolerCandidates = candidates("cooler", input.mode, undefined, overrides).filter((item) => {
    const spec = item.specs.cooler;
    return Boolean(spec && spec.sockets.includes(cpuSpec.socket) && spec.tdpRating >= cpuSpec.tdp + 10);
  });
  if (coolerCandidates.length === 0) return null;
  const cooler = strategy === "value"
    ? pick(coolerCandidates, cheapFirst)[0]
    : pick(coolerCandidates, (a, b) => {
        const target = cpuSpec.tdp * 1.45;
        return Math.abs((a.specs.cooler?.tdpRating ?? 0) - target) - Math.abs((b.specs.cooler?.tdpRating ?? 0) - target);
      })[0];

  const provisional: Partial<Record<CategoryId, Product>> = { cpu, gpu, motherboard: board, ram, storage, cooler };
  const needPsu = recommendedPsu(provisional);
  const psuCandidates = candidates("psu", input.mode, undefined, overrides).filter((power) => {
    const spec = power.specs.psu;
    if (!spec || spec.wattage < needPsu) return false;
    if (gpuSpec.powerConnectors.includes("16-pin") && !spec.twelveVhpwr) return false;
    if (gpuSpec.powerConnectors.includes("3× 8-pin") && spec.pcie8Pin < 3) return false;
    if (gpuSpec.powerConnectors.includes("2× 8-pin") && spec.pcie8Pin < 2) return false;
    return true;
  });
  if (psuCandidates.length === 0) return null;
  const psu = strategy !== "reliability"
    ? pick(psuCandidates, cheapFirst)[0]
    : pick(psuCandidates, (a, b) => {
        const score = (item: Product) => ((item.specs.psu?.efficiency === "80+ Gold" ? 20 : 0) + (item.specs.psu?.wattage ?? 0) / 20);
        return score(b) - score(a) || cheapFirst(a, b);
      })[0];

  const caseCandidates = candidates("case", input.mode, undefined, overrides).filter((item) => {
    const spec = item.specs.case;
    if (!spec) return false;
    return spec.formFactors.includes(boardSpec.formFactor)
      && gpuSpec.lengthMm <= spec.maxGpuLengthMm
      && (cooler.specs.cooler?.type === "aio" ? (cooler.specs.cooler.radiatorMm ?? 0) <= spec.maxRadiatorMm : (cooler.specs.cooler?.heightMm ?? 0) <= spec.maxCoolerHeightMm);
  });
  if (caseCandidates.length === 0) return null;
  const pcCase = strategy !== "reliability"
    ? pick(caseCandidates, cheapFirst)[0]
    : pick(caseCandidates, (a, b) => (b.specs.case?.includedFans ?? 0) - (a.specs.case?.includedFans ?? 0) || b.performance.gaming - a.performance.gaming)[0];

  const components: Partial<Record<CategoryId, BuildComponentSelection>> = {
    cpu: chosen(cpu, "cpu", input.mode),
    motherboard: chosen(board, "motherboard", input.mode),
    ram: chosen(ram, "ram", input.mode),
    gpu: chosen(gpu, "gpu", input.mode),
    storage: chosen(storage, "storage", input.mode),
    cooler: chosen(cooler, "cooler", input.mode),
    psu: chosen(psu, "psu", input.mode),
    case: chosen(pcCase, "case", input.mode),
  };

  if (strategy !== "value" && (cpuSpec.tdp + gpuSpec.tdp > 280 || strategy === "reliability")) {
    const fanCandidates = candidates("fans", input.mode, undefined, overrides);
    if (fanCandidates.length > 0) components.fans = chosen(fanCandidates[0], "fans", input.mode);
  }

  if (input.includePeripherals) {
    const matcher = input.resolution === "4k" ? "3840" : input.resolution === "1440p" ? "2560" : "1920";
    const monitor = candidates("monitor", input.mode, undefined, overrides)
      .filter(item => input.resolution === "none" || item.specs.monitor?.resolution.includes(matcher)).sort(cheapFirst)[0];
    const keyboard = candidates("keyboard", input.mode, undefined, overrides).sort(cheapFirst)[0];
    const mouse = candidates("mouse", input.mode, undefined, overrides).sort(cheapFirst)[0];
    if (!monitor || !keyboard || !mouse) return null;
    components.monitor = chosen(monitor, "monitor", input.mode);
    components.keyboard = chosen(keyboard, "keyboard", input.mode);
    components.mouse = chosen(mouse, "mouse", input.mode);
  }

  const pricing = computePricing(components, input.mode, overrides, input.budget);
  const parts: Partial<Record<CategoryId, Product>> = {};
  for (const [category, selection] of Object.entries(components)) {
    if (!selection) continue;
    const product = getProduct(selection.productId);
    if (product) parts[category as CategoryId] = product;
  }
  const compatibility = analyzeCompatibility(parts);
  if (compatibility.status === "incompatible") return null;
  const performance = buildPerformance(parts);
  const useCaseScore = performanceForUseCase(parts, input.useCase);
  const valueScore = (useCaseScore / Math.max(1, pricing.total)) * 1000;
  const efficiencyScore = Math.max(0, Math.min(100, Math.round(valueScore * 10)));
  const reasons: Partial<Record<CategoryId, string>> = {};
  for (const category of Object.keys(components) as CategoryId[]) reasons[category] = "why." + strategy + "." + category;

  return {
    key: strategy + "-" + cpu.id + "-" + gpu.id + "-" + board.id,
    strategy, components, total: pricing.total, pricing, compatibility, performance, useCaseScore, valueScore, efficiencyScore, reasons,
  };
}

export function screenFor(use: UseCaseId): TargetResolution {
  return use === "gaming-4k" ? "4k" : use === "gaming-1440p" ? "1440p" : "1080p";
}

function stockPenalty(config: SmartConfig) {
  return Object.values(config.components).reduce((sum, item) => {
    const rank = item ? stockRank(item.productId, item.condition) : 0;
    return sum + [0, 1, 3, 6][rank];
  }, 0);
}

export function generateSmartBuilds(input: SmartBuildInput): SmartBuildResult {
  const overrides = input.overrides ?? {};
  const cpus = candidates("cpu", input.mode, input.cpuBrand, overrides);
  const gpus = candidates("gpu", input.mode, input.gpuBrand, overrides);
  const strategies: SmartStrategy[] = ["performance", "value", "reliability"];
  const results: SmartConfig[] = [];
  let cheapestOverall: number | null = null;

  for (const strategy of strategies) {
    let best: SmartConfig | null = null;
    for (const cpu of cpus) {
      for (const gpu of gpus) {
        // Keep a low-cost option when an in-stock alternative would exceed the budget.
        const lowest = assemble(cpu, gpu, input, strategy);
        const available = strategy === "value" ? assemble(cpu, gpu, input, strategy, true) : null;
        const attempt = available && available.total <= input.budget &&
          (!lowest || lowest.total > input.budget || stockPenalty(available) < stockPenalty(lowest)) ? available : lowest ?? available;
        if (!attempt) continue;
        cheapestOverall = Math.min(cheapestOverall ?? Infinity, attempt.total, lowest?.total ?? Infinity);
        if (attempt.total > input.budget) continue;
        if (!best) { best = attempt; continue; }
        if (strategy === "performance") {
          if (attempt.useCaseScore > best.useCaseScore || (attempt.useCaseScore === best.useCaseScore && attempt.total < best.total)) best = attempt;
        } else if (strategy === "value") {
          if (stockPenalty(attempt) !== stockPenalty(best)) {
            if (stockPenalty(attempt) < stockPenalty(best)) best = attempt;
            continue;
          }
          const candidate = attempt.valueScore * 1000 + attempt.useCaseScore;
          const current = best.valueScore * 1000 + best.useCaseScore;
          if (candidate > current) best = attempt;
        } else {
          const reliability = (item: SmartConfig) => item.compatibility.score * 2 + item.performance.upgrade + (item.pricing.confidence === "medium" ? 10 : 0);
          if (reliability(attempt) > reliability(best) || (reliability(attempt) === reliability(best) && attempt.useCaseScore > best.useCaseScore)) best = attempt;
        }
      }
    }
    if (best) results.push(best);
  }

  const deduped: SmartConfig[] = [];
  const seen = new Set<string>();
  for (const result of results) {
    const key = Object.entries(result.components).map(([category, selection]) => category + ":" + selection?.productId + ":" + selection?.condition).sort().join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(result);
  }

  const minimumBudget = cheapestOverall;
  return {
    configs: deduped.sort((a,b) => stockPenalty(a) - stockPenalty(b) || a.total - b.total),
    minimumBudget,
    limited: deduped.length < 3,
    budget: input.budget,
    useCase: input.useCase,
  };
}
// Budget thresholds can change the memory and storage choices. Check the proposed
// amount again before showing an action, so a retry always has a real result.
export function findBudgetOption(input: SmartBuildInput): SmartBuildInput | null {
  const matches: SmartBuildInput[] = [];
  for (const mode of [...new Set<MarketMode>([input.mode, "new", "hybrid"])]) {
    const next: SmartBuildInput = {...input, mode, cpuBrand: "any", gpuBrand: "any"};
    for (let pass = 0; pass < 5; pass++) {
      const result = generateSmartBuilds(next);
      if (result.configs.length) { matches.push(next); break; }
      const min = result.minimumBudget;
      if (!min || min <= next.budget || min > 100000) break;
      next.budget = Math.ceil(min);
    }
  }
  return matches.sort((a,b) => a.budget - b.budget)[0] ?? null;
}
