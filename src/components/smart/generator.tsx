"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Cpu, Wallet } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { generateSmartBuilds } from "@/lib/smart-build";
import type { SmartBuildInput, SmartBuildResult, SmartConfig } from "@/lib/smart-build";
import { useBuildStore } from "@/lib/store";
import { uid } from "@/lib/utils";
import { USE_CASE_IDS } from "@/lib/types";
import type { Build, UseCaseId } from "@/lib/types";
import { SmartResultCard } from "./result-card";
import { SmartForm } from "./form";

const DEFAULT_INPUT: SmartBuildInput = { budget: 12000, useCase: "gaming-1080p", mode: "new", cpuBrand: "any", gpuBrand: "any", resolution: "1080p", includePeripherals: false };

export function SmartGenerator() {
  const { t, locale } = useI18n();
  const params = useSearchParams();
  const router = useRouter();
  const loadBuild = useBuildStore((state) => state.loadBuild);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const hasHydrated = useBuildStore((state) => state.hasHydrated);
  const [input, setInput] = useState<SmartBuildInput>(DEFAULT_INPUT);
  const [result, setResult] = useState<SmartBuildResult | null>(null);
  const [pending, setPending] = useState(false);
  const initial = useRef(false);
  const overridesRef = useRef(overrides);

  useEffect(() => {
    overridesRef.current = overrides;
  }, [overrides]);

  useEffect(() => {
    if (initial.current || !hasHydrated) return;
    initial.current = true;
    const parsedBudget = Number(params.get("budget"));
    const rawUseCase = params.get("useCase");
    const rawMode = params.get("mode");
    const next: SmartBuildInput = {
      ...DEFAULT_INPUT,
      budget: Number.isFinite(parsedBudget) && parsedBudget >= 2000 ? Math.min(parsedBudget, 100000) : DEFAULT_INPUT.budget,
      useCase: rawUseCase && USE_CASE_IDS.includes(rawUseCase as UseCaseId) ? (rawUseCase as UseCaseId) : DEFAULT_INPUT.useCase,
      mode: rawMode === "used" || rawMode === "hybrid" || rawMode === "new" ? rawMode : DEFAULT_INPUT.mode,
    };
    setInput(next);
    if (params.get("budget") || params.get("useCase")) {
      setPending(true);
      const timer = window.setTimeout(() => { setResult(generateSmartBuilds({ ...next, overrides: overridesRef.current })); setPending(false); }, 30);
      return () => window.clearTimeout(timer);
    }
  }, [params, hasHydrated]);

  const generate = () => {
    setPending(true);
    window.setTimeout(() => { setResult(generateSmartBuilds({ ...input, overrides })); setPending(false); }, 30);
  };

  const handleLoad = (config: SmartConfig) => {
    const now = new Date().toISOString();
    const build: Build = { id: uid("smart"), name: t("smart.strategy." + config.strategy) + " · " + t("useCase." + input.useCase), components: config.components, mode: input.mode, createdAt: now, updatedAt: now, public: false, budget: input.budget, useCase: input.useCase };
    loadBuild(build);
    router.push("/builder");
  };

  return (
    <div className="container-page py-8">
      <div className="mb-6 max-w-[78ch]"><p className="eyebrow mb-2">{t("smart.eyebrow")}</p><h1 className="text-[clamp(28px,4vw,45px)] font-[650] tracking-[-.05em]">{t("smart.title")}</h1><p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t("smart.subtitle")}</p></div>
      <div className="grid items-start gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
        <SmartForm value={input} onChange={setInput} onGenerate={generate} pending={pending} />
        <section aria-live="polite" aria-busy={pending}>
          {pending ? <div className="space-y-3"><div className="skeleton h-24 rounded-2xl" /><div className="skeleton h-72 rounded-2xl" /><div className="skeleton h-72 rounded-2xl" /></div> : !result ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-20 text-center"><Cpu className="mx-auto h-7 w-7 text-subtle" /><p className="mt-3 text-[14px] font-[600]">{t("smart.tryTitle")}</p><p className="mx-auto mt-1.5 max-w-[42ch] text-[11px] leading-relaxed text-muted">{t("smart.tryBody")}</p></div>
          ) : result.configs.length === 0 ? (
            <div className="card !p-5"><div className="flex gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--warning-soft)] text-[var(--warning)]"><Wallet className="h-4 w-4" /></span><div><h2 className="text-[15px] font-[640]">{t("smart.insufficient")}</h2>{result.minimumBudget && <p className="mt-1.5 text-[11px] text-muted">{t("smart.minBudget", { amount: formatMad(result.minimumBudget, locale) })}</p>}</div></div></div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-end justify-between gap-2"><div><h2 className="text-[18px] font-[640] tracking-[-.03em]">{t("smart.results")}</h2><p className="mt-0.5 text-[10px] text-subtle">{t("smart.resultsHint")}</p></div>{result.limited && <span className="badge badge-warning">{t("smart.limited")}</span>}</div>
              {result.configs.map((config) => <SmartResultCard key={config.key} config={config} budget={input.budget} onLoad={handleLoad} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}