"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Cpu, Info, Sparkles, Wand2 } from "lucide-react";
import { CORE_CATEGORIES, OPTIONAL_CATEGORIES, getProductsByCategory } from "@/lib/catalog";
import { useI18n, formatMad } from "@/lib/i18n";
import { estimatePcValue } from "@/lib/estimator";
import type { ConditionGrade } from "@/lib/estimator";
import { useBuildStore } from "@/lib/store";
import type { CategoryId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { EstimateResultPanel } from "./result";

const ORDER: CategoryId[] = [...CORE_CATEGORIES, ...OPTIONAL_CATEGORIES];
const GRADES: ConditionGrade[] = ["excellent", "good", "fair"];

export function EstimatorWorkspace() {
  const { t, locale, nf } = useI18n();
  const components = useBuildStore((state) => state.current.components);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const setComponent = useBuildStore((state) => state.setComponent);
  const resetBuild = useBuildStore((state) => state.resetBuild);
  const [age, setAge] = useState(2);
  const [grade, setGrade] = useState<ConditionGrade>("good");
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => submitted ? estimatePcValue(components, age, grade, overrides) : null, [submitted, components, age, grade, overrides]);

  return (
    <div className="container-page py-8">
      <div className="mb-6 max-w-[78ch]"><p className="eyebrow mb-2 flex items-center gap-2"><Calculator className="h-3 w-3 text-[var(--secondary)]" />{t("estimator.eyebrow")}</p><h1 className="text-[clamp(28px,4.4vw,48px)] font-[650] tracking-[-.05em]">{t("estimator.title")}</h1><p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t("estimator.subtitle")}</p></div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-4">
          <section className="card !p-4">
            <div className="flex items-center justify-between gap-2"><div><h2 className="section-title !text-[15px]">{t("estimator.components")}</h2><p className="mt-1 text-[9.5px] leading-relaxed text-muted">{t("estimator.componentsHint")}</p></div><span className="badge badge-muted !text-[8px]">{nf(Object.keys(components).length)}/{ORDER.length}</span></div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {ORDER.map((category) => {
                const products = getProductsByCategory(category);
                const selected = components[category];
                return (
                  <label key={category}><span className="label">{t("category." + category)}</span><select value={selected?.productId ?? ""} onChange={(event) => setComponent(category, event.target.value || null)} className="select !text-[10.5px]"><option value="">{t("estimator.selectEmpty")}</option>{products.map((product) => <option key={product.id} value={product.id}>{product.name} · {product.price.usedRange ? formatMad(product.price.usedRange[0], locale) + " " + t("common.used") : t("estimator.noUsedRef")}</option>)}</select></label>
                );
              })}
            </div>
            <div className="mt-3 flex flex-wrap gap-2"><Link href="/builder" className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[10px]"><Wand2 className="h-3.5 w-3.5" />{t("builder.title")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link><button type="button" onClick={() => { resetBuild(); setSubmitted(false); }} className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[10px] text-subtle">{t("estimator.reset")}</button></div>
          </section>

          <section className="card !p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="pc-age" className="label">{t("estimator.age")}</label><div className="flex items-center gap-2"><input id="pc-age" type="range" min={0} max={8} step={1} value={age} onChange={(event) => setAge(Number(event.target.value))} className="w-full accent-[var(--primary)]" /><span className="w-20 shrink-0 text-end text-[11px] font-medium tabular-nums">{t("estimator.years", { count: nf(age) })}</span></div><p className="mt-2 text-[9px] leading-relaxed text-subtle">{t("estimator.formula")}</p></div>
              <div><span className="label">{t("estimator.grade")}</span><div className="space-y-1.5">{GRADES.map((item) => <button key={item} type="button" onClick={() => setGrade(item)} aria-pressed={grade === item} className={cn("flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-start text-[9.5px]", grade === item ? "border-[var(--primary)]/50 bg-[var(--primary-soft)] font-medium" : "border-line bg-[var(--elevated)]/40")}><span>{t("estimator.grade." + item)}</span>{grade === item && <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />}</button>)}</div></div>
            </div>
            <button type="button" onClick={() => setSubmitted(true)} className="btn btn-primary btn-sm mt-4 w-full"><Sparkles className="h-3.5 w-3.5" />{t("estimator.estimate")}</button>
          </section>

          <div className="rounded-xl border border-line bg-[var(--surface)] px-4 py-3"><p className="flex items-start gap-2 text-[9.5px] leading-relaxed text-subtle"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />{t("estimator.formula")}</p></div>
        </div>
        <aside className="lg:sticky lg:top-20"><EstimateResultPanel result={result} age={age} grade={grade} onReset={() => { setSubmitted(false); setAge(2); setGrade("good"); }} /></aside>
      </div>
    </div>
  );
}