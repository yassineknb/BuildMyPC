import { makePartsList } from "@/lib/build-view";
import { effectivePrice } from "@/lib/pricing";
import type { BuildComponentSelection, CategoryId, PriceOverride } from "@/lib/types";

export type ConditionGrade = "excellent" | "good" | "fair";

export interface EstimateLine { category: CategoryId; label: string; base: number; adjusted: number }
export interface EstimateResult { lines: EstimateLine[]; low: number; high: number; base: number; ageFactor: number; gradeFactor: number; covered: number; total: number }

export const AGE_FACTORS: Array<{ max: number; factor: number }> = [
  { max: 0, factor: 1 }, { max: 1, factor: 0.92 }, { max: 2, factor: 0.82 }, { max: 3, factor: 0.72 }, { max: 4, factor: 0.62 }, { max: 99, factor: 0.52 },
];
export const GRADE_FACTORS: Record<ConditionGrade, number> = { excellent: 1, good: 0.9, fair: 0.75 };

export function ageFactor(years: number): number {
  const found = AGE_FACTORS.find((item) => years <= item.max);
  return found ? found.factor : 0.52;
}

export function estimatePcValue(components: Partial<Record<CategoryId, BuildComponentSelection>>, ageYears: number, grade: ConditionGrade, overrides: Record<string, PriceOverride> = {}): EstimateResult {
  const rows = makePartsList(components, overrides);
  const factor = ageFactor(Math.max(0, ageYears));
  const gradeFactor = GRADE_FACTORS[grade];
  const lines: EstimateLine[] = [];
  let base = 0;
  for (const row of rows) {
    // Never substitute a new price for a used estimate: it would overstate the
    // machine's value and mislabel a new reference as a used quote.
    const reference = effectivePrice(row.product, "used", overrides);
    if (reference === null || reference <= 0) continue;
    const adjusted = Math.round((reference * factor * gradeFactor) / 10) * 10;
    base += reference;
    lines.push({ category: row.category, label: row.product.name, base: reference, adjusted });
  }
  const mid = lines.reduce((sum, line) => sum + line.adjusted, 0);
  return { lines, low: Math.round((mid * 0.9) / 10) * 10, high: Math.round((mid * 1.1) / 10) * 10, base, ageFactor: factor, gradeFactor, covered: lines.length, total: rows.length };
}