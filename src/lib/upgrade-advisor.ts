import {soldOut} from "./market";
import { getProductsByCategory } from "@/lib/catalog";
import { preferredCondition } from "@/lib/conditions";
import { analyzeCompatibility } from "@/lib/compatibility";
import type { Parts } from "@/lib/compatibility";
import { performanceForUseCase } from "@/lib/performance";
import { effectivePrice, resolveParts } from "@/lib/pricing";
import { uid } from "@/lib/utils";
import type { BuildComponentSelection, CategoryId, MarketMode, PriceOverride, Product, UseCaseId } from "@/lib/types";

export interface UpgradeInput { components: Partial<Record<CategoryId, BuildComponentSelection>>; budget: number; useCase: UseCaseId; mode: MarketMode }
export interface UpgradeSuggestion { id: string; category: CategoryId; product: Product; condition: "new" | "used"; cost: number; delta: number; reason: "bottleneck" | "use-case" }
export interface UpgradePlan { currentScore: number; projectedScore: number; suggestions: UpgradeSuggestion[]; totalCost: number; remaining: number; complete: boolean }

const PRIORITY: Partial<Record<UseCaseId, CategoryId[]>> = {
  office: ["cpu", "ram", "storage"],
  "budget-gaming": ["gpu", "cpu", "ram", "storage"],
  "competitive-gaming": ["gpu", "cpu", "ram", "storage"],
  "gaming-1080p": ["gpu", "cpu", "ram", "storage"],
  "gaming-1440p": ["gpu", "cpu", "ram", "storage"],
  "gaming-4k": ["gpu", "cpu", "ram", "storage"],
  programming: ["cpu", "ram", "storage"],
  "data-science": ["cpu", "ram", "gpu", "storage"],
  "machine-learning": ["gpu", "ram", "cpu", "storage"],
  "deep-learning": ["gpu", "ram", "cpu", "storage"],
  "local-llm": ["gpu", "ram", "cpu", "storage"],
  "cloud-virtualization": ["cpu", "ram", "storage"],
  "video-editing": ["cpu", "ram", "gpu", "storage"],
  "3d-modeling": ["cpu", "gpu", "ram", "storage"],
  "cad-engineering": ["cpu", "ram", "gpu", "storage"],
  workstation: ["cpu", "ram", "gpu", "storage"],
  streaming: ["cpu", "gpu", "ram", "storage"],
};
const UPGRADABLE: CategoryId[] = ["gpu", "cpu", "ram", "storage", "psu", "cooler"];

export function createUpgradePlan(input: UpgradeInput, overrides: Record<string, PriceOverride> = {}): UpgradePlan {
  const parts = resolveParts(input.components);
  const baseScore = performanceForUseCase(parts, input.useCase);
  let working: Parts = { ...parts };
  const suggestions: UpgradeSuggestion[] = [];
  let spent = 0;
  const priority = PRIORITY[input.useCase] ?? ["gpu", "cpu", "ram", "storage"];
  const currentScore = Math.round(baseScore);

  for (const category of priority) {
    if (!UPGRADABLE.includes(category)) continue;
    if (suggestions.length >= 3) break;
    const current = working[category];
    const pref = preferredCondition(category, input.mode);
    const candidates = getProductsByCategory(category)
      .filter((product) => !current || product.id !== current.id)
      .map((product) => {
        const condition=input.mode==="hybrid"&&(effectivePrice(product,pref,overrides)===null||soldOut(product.id,pref))?"new":pref;const price = effectivePrice(product, condition, overrides);
        const candidateParts = { ...working, [category]: product } as Parts;
        const compatibility = analyzeCompatibility(candidateParts);
        const score = performanceForUseCase(candidateParts, input.useCase);
        const delta = score - performanceForUseCase(working, input.useCase);
        return { product, condition,price, delta, compatible: compatibility.status !== "incompatible", score };
      })
      .filter(item=>!soldOut(item.product.id,item.condition))
      .filter((item) => (item.product.specs.ram?.capacityGb??0)>=(current?.specs.ram?.capacityGb??0)&&(item.product.specs.storage?.capacityGb??0)>=(current?.specs.storage?.capacityGb??0)&&item.compatible && item.price !== null && item.price > 0 && item.delta >= 3)
      .sort((a, b) => (b.delta / (b.price as number)) - (a.delta / (a.price as number)));
    const pick = candidates.find((item) => (item.price as number) <= input.budget - spent);
    if (!pick) continue;
    const product = pick.product;
    spent += pick.price as number;
    working = { ...working, [category]: product };
    suggestions.push({ id: uid("up"), category, product, condition:pick.condition, cost: pick.price as number, delta: Math.round(pick.delta), reason: "bottleneck" });
  }

  const projected = performanceForUseCase(working, input.useCase);
  return { currentScore, projectedScore: Math.round(projected), suggestions, totalCost: spent, remaining: Math.max(0, input.budget - spent), complete: suggestions.length === 0 };
}