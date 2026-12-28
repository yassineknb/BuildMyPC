"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Gauge, Sparkles, TrendingUp } from "lucide-react";
import { CORE_CATEGORIES, OPTIONAL_CATEGORIES, getProductsByCategory } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { createUpgradePlan } from "@/lib/upgrade-advisor";
import type { UpgradePlan } from "@/lib/upgrade-advisor";
import { useBuildStore } from "@/lib/store";
import { USE_CASE_IDS } from "@/lib/types";
import type { Build, CategoryId, MarketMode, UseCaseId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { UpgradePlanPanel } from "./plan-panel";

const ORDER: CategoryId[] = [...CORE_CATEGORIES, ...OPTIONAL_CATEGORIES];

export function UpgradeWorkspace() {
  const { t, nf } = useI18n();
  const router = useRouter();
  const current = useBuildStore((state) => state.current);
  const components = current.components;
  const overrides = useBuildStore((state) => state.priceOverrides);
  const setComponent = useBuildStore((state) => state.setComponent);
  const loadBuild = useBuildStore((state) => state.loadBuild);
  const [budget, setBudget] = useState(6000);
  const [useCase, setUseCase] = useState<UseCaseId>("gaming-1080p");
  const [mode, setMode] = useState<MarketMode>("new");
  const [plan, setPlan] = useState<UpgradePlan | null>(null);

  const generate = () => setPlan(createUpgradePlan({ components, budget, useCase, mode }, overrides));
  const apply = () => {
    if (!plan) return;
    const next = { ...components };
    for (const suggestion of plan.suggestions) next[suggestion.category] = { productId: suggestion.product.id, condition: suggestion.condition };
    const build: Build = { ...current, components: next, mode, updatedAt: new Date().toISOString() };
    loadBuild(build);
    router.push("/builder");
  };

  return (
    <div className="container-page py-8">
      <div className="mb-6 max-w-[78ch]"><p className="eyebrow mb-2 flex items-center gap-2"><TrendingUp className="h-3 w-3 text-[var(--success)]" />{t("upgrade.eyebrow")}</p><h1 className="text-[clamp(28px,4.4vw,48px)] font-[650] tracking-[-.05em]">{t("upgrade.title")}</h1><p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t("upgrade.subtitle")}</p></div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-4">
          <section className="card !p-4">
            <div className="flex items-center justify-between gap-2"><div><h2 className="section-title !text-[15px]">{t("upgrade.current")}</h2><p className="mt-1 text-[9.5px] leading-relaxed text-muted">{t("upgrade.currentHint")}</p></div><span className="badge badge-muted !text-[8px]">{nf(Object.keys(components).length)}/{ORDER.length}</span></div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">{ORDER.map((category) => { const products = getProductsByCategory(category); return <label key={category}><span className="label">{t("category." + category)}</span><select value={components[category]?.productId ?? ""} onChange={(event) => setComponent(category, event.target.value || null)} className="select !text-[10.5px]"><option value="">—</option>{products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}</select></label>; })}</div>
          </section>
          <section className="card !p-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <label><span className="label">{t("upgrade.budget")}</span><input type="number" min={2000} max={50000} step={500} value={budget} onChange={(event) => setBudget(Number(event.target.value))} className="input !text-[11px] tabular-nums" /></label>
              <label><span className="label">{t("upgrade.useCase")}</span><select value={useCase} onChange={(event) => setUseCase(event.target.value as UseCaseId)} className="select !text-[10.5px]">{USE_CASE_IDS.map((id) => <option key={id} value={id}>{t("useCase." + id)}</option>)}</select></label>
              <div><span className="label">{t("upgrade.mode")}</span><div className="grid grid-cols-3 gap-1">{(["new", "used", "hybrid"] as MarketMode[]).map((item) => <button key={item} type="button" onClick={() => setMode(item)} aria-pressed={mode === item} className={cn("rounded-lg border px-1 py-2 text-[9px]", mode === item ? "border-[var(--primary)]/50 bg-[var(--primary-soft)] font-medium" : "border-line bg-[var(--elevated)]/40 text-muted")}>{t("mode." + item)}</button>)}</div></div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><Link href="/builder" className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[10px]">{t("upgrade.current")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link><button type="button" onClick={generate} className="btn btn-primary btn-sm"><Sparkles className="h-3.5 w-3.5" />{t("upgrade.generate")}</button></div>
          </section>
          <div className="rounded-xl border border-line bg-[var(--surface)] px-4 py-3"><p className="flex items-start gap-2 text-[9.5px] leading-relaxed text-subtle"><Gauge className="mt-0.5 h-3.5 w-3.5 shrink-0" />{t("upgrade.keep")}</p></div>
        </div>
        <aside className="lg:sticky lg:top-20"><UpgradePlanPanel plan={plan} onApply={apply} /></aside>
      </div>
    </div>
  );
}
