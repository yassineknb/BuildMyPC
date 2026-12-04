import type { PerformanceScores, Product, UseCaseId } from "@/lib/types";
import type { Parts } from "@/lib/compatibility";

export function productOverallScore(product: Product): number {
  const p = product.performance;
  return Math.round(p.gaming * 0.22 + p.productivity * 0.18 + p.multitasking * 0.12 + p.ai * 0.08 + p.video * 0.14 + p.render * 0.11 + p.upgrade * 0.15);
}

export interface BuildPerformance extends PerformanceScores {
  overall: number;
  balance: "gpu-limited" | "cpu-limited" | "balanced" | "unknown";
}

const empty: PerformanceScores = { gaming: 0, productivity: 0, multitasking: 0, ai: 0, video: 0, render: 0, upgrade: 0 };

export function buildPerformance(parts: Parts): BuildPerformance {
  const cpu = parts.cpu?.performance ?? empty;
  const gpu = parts.gpu?.performance ?? empty;
  const ram = parts.ram?.performance ?? empty;
  const ssd = parts.storage?.performance ?? empty;
  const board = parts.motherboard?.performance ?? empty;
  const psu = parts.psu?.performance ?? empty;
  const cooler = parts.cooler?.performance ?? empty;

  const hasGpu = Boolean(parts.gpu);
  const gaming = Math.round((hasGpu ? gpu.gaming * 0.72 : 0) + cpu.gaming * 0.24 + ram.gaming * 0.04);
  const productivity = Math.round(cpu.productivity * 0.45 + gpu.productivity * 0.15 + ram.productivity * 0.2 + ssd.productivity * 0.12 + board.productivity * 0.08);
  const multitasking = Math.round(cpu.multitasking * 0.42 + ram.multitasking * 0.38 + ssd.multitasking * 0.12 + gpu.multitasking * 0.08);
  const ai = Math.round(gpu.ai * 0.62 + cpu.ai * 0.12 + ram.ai * 0.18 + ssd.ai * 0.08);
  const video = Math.round(gpu.video * 0.35 + cpu.video * 0.38 + ram.video * 0.15 + ssd.video * 0.12);
  const render = Math.round(gpu.render * 0.4 + cpu.render * 0.45 + ram.render * 0.1 + ssd.render * 0.05);
  const upgrade = Math.round(board.upgrade * 0.35 + psu.upgrade * 0.25 + cpu.upgrade * 0.18 + ram.upgrade * 0.12 + cooler.upgrade * 0.1);
  const overall = Math.round(gaming * 0.22 + productivity * 0.18 + multitasking * 0.12 + ai * 0.08 + video * 0.14 + render * 0.11 + upgrade * 0.15);

  let balance: BuildPerformance["balance"] = "unknown";
  if (parts.cpu && parts.gpu) {
    const delta = gpu.gaming - cpu.gaming;
    balance = delta > 16 ? "cpu-limited" : delta < -16 ? "gpu-limited" : "balanced";
  }

  return { gaming, productivity, multitasking, ai, video, render, upgrade, overall, balance };
}

export const USE_CASE_WEIGHTS: Record<UseCaseId, Partial<PerformanceScores>> = {
  office: { productivity: 0.45, multitasking: 0.25, upgrade: 0.15, gaming: 0.15 },
  "budget-gaming": { gaming: 0.6, upgrade: 0.2, productivity: 0.1, render: 0.1 },
  "competitive-gaming": { gaming: 0.7, productivity: 0.1, upgrade: 0.1, multitasking: 0.1 },
  "gaming-1080p": { gaming: 0.65, productivity: 0.1, upgrade: 0.15, render: 0.1 },
  "gaming-1440p": { gaming: 0.62, render: 0.12, productivity: 0.1, upgrade: 0.16 },
  "gaming-4k": { gaming: 0.66, render: 0.14, video: 0.08, upgrade: 0.12 },
  programming: { productivity: 0.35, multitasking: 0.28, gaming: 0.12, upgrade: 0.25 },
  "data-science": { productivity: 0.27, multitasking: 0.28, ai: 0.23, render: 0.12, upgrade: 0.1 },
  "machine-learning": { ai: 0.4, productivity: 0.18, multitasking: 0.17, render: 0.15, upgrade: 0.1 },
  "deep-learning": { ai: 0.52, render: 0.16, productivity: 0.14, multitasking: 0.1, upgrade: 0.08 },
  "local-llm": { ai: 0.5, multitasking: 0.18, productivity: 0.12, upgrade: 0.12, render: 0.08 },
  "cloud-virtualization": { multitasking: 0.4, productivity: 0.24, upgrade: 0.18, ai: 0.08, render: 0.1 },
  "video-editing": { video: 0.42, productivity: 0.2, multitasking: 0.16, render: 0.12, upgrade: 0.1 },
  "3d-modeling": { render: 0.38, video: 0.2, productivity: 0.18, gaming: 0.1, upgrade: 0.14 },
  "cad-engineering": { productivity: 0.35, render: 0.3, gaming: 0.1, multitasking: 0.15, upgrade: 0.1 },
  workstation: { productivity: 0.28, render: 0.24, video: 0.18, ai: 0.14, upgrade: 0.16 },
  streaming: { video: 0.32, gaming: 0.24, multitasking: 0.2, productivity: 0.12, upgrade: 0.12 },
};

export function performanceForUseCase(parts: Parts, useCase: UseCaseId): number {
  const scores = buildPerformance(parts);
  const weights = USE_CASE_WEIGHTS[useCase];
  let total = 0;
  for (const [key, weight] of Object.entries(weights)) {
    total += (scores[key as keyof PerformanceScores] ?? 0) * (weight ?? 0);
  }
  return Math.round(total);
}

export function productSuitability(product: Product, useCase: UseCaseId): number {
  const scores = product.performance;
  const weights = USE_CASE_WEIGHTS[useCase];
  let total = 0;
  for (const [key, weight] of Object.entries(weights)) {
    total += (scores[key as keyof PerformanceScores] ?? 0) * (weight ?? 0);
  }
  return Math.round(total);
}
