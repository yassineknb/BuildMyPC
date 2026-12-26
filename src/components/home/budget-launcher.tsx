"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Calculator, Sparkles } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { USE_CASE_IDS } from "@/lib/types";
import type { UseCaseId } from "@/lib/types";

const QUICK_BUDGETS = [5000, 8000, 12000, 20000, 32000];

export function BudgetLauncher() {
  const { t, locale, nf } = useI18n();
  const router = useRouter();
  const [budget, setBudget] = useState(10000);
  const [useCase, setUseCase] = useState<UseCaseId>("gaming-1080p");

  const quickUseCases = useMemo(() => USE_CASE_IDS.filter((id) => ["gaming-1080p", "gaming-1440p", "video-editing", "programming", "office", "local-llm"].includes(id)), []);
  const percent = ((budget - 2000) / (50000 - 2000)) * 100;

  return (
    <section className="container-page py-16 lg:py-20" data-reveal>
      <div className="relative overflow-hidden rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] sm:p-8 lg:p-10">
        <div className="absolute end-0 top-0 h-64 w-64 rounded-full bg-[var(--secondary)] opacity-[.06] blur-3xl" aria-hidden="true" />
        <div className="relative grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow mb-3 flex items-center gap-2"><Sparkles className="h-3 w-3 text-[var(--secondary)]" />{t("nav.smart")}</p>
            <h2 className="max-w-lg text-balance text-[clamp(26px,3.4vw,38px)] font-[650] tracking-[-.045em]">{t("home.budget.title")}</h2>
            <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-muted">{t("home.budget.subtitle")}</p>
            <p className="mt-5 flex items-center gap-2 text-[11px] text-subtle"><Calculator className="h-3.5 w-3.5" />{t("home.budget.note")}</p>
          </div>

          <div className="rounded-2xl border border-line bg-[color-mix(in_srgb,var(--background)_45%,transparent)] p-5 sm:p-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <label htmlFor="quick-budget" className="label">{t("home.budget.amount")}</label>
                <p className="text-[clamp(27px,4vw,38px)] font-[660] leading-none tracking-[-.045em]">{formatMad(budget, locale)}</p>
              </div>
              <div className="flex gap-1.5">
                {[budget - 1000, budget + 1000].map((value) => (
                  <button key={value} type="button" className="chip !px-2.5 !text-[10px]" onClick={() => setBudget(Math.max(2000, Math.min(50000, value)))}>{value > budget ? "+" : "−"}{nf(1000)}</button>
                ))}
              </div>
            </div>
            <input id="quick-budget" type="range" min={2000} max={50000} step={500} value={budget} onChange={(event) => setBudget(Number(event.target.value))} className="mt-5 w-full" aria-valuetext={formatMad(budget, locale)} style={{ background: "linear-gradient(90deg, var(--primary) " + percent + "%, var(--border-strong) " + percent + "%)", height: 5, borderRadius: 999, appearance: "none", outline: "none" }} />
            <div className="mt-3 flex justify-between text-[9.5px] text-subtle"><span>2 000 MAD</span><span>50 000 MAD</span></div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {QUICK_BUDGETS.map((value) => <button key={value} type="button" onClick={() => setBudget(value)} className={"chip !py-1 !text-[10px]" + (budget === value ? " chip-active" : "")}>{nf(value)}</button>)}
            </div>

            <div className="mt-6">
              <label htmlFor="quick-usecase" className="label">{t("home.budget.useCase")}</label>
              <div className="flex flex-wrap gap-1.5" id="quick-usecase" role="group" aria-label={t("home.budget.useCase")}>
                {quickUseCases.map((id) => (
                  <button key={id} type="button" onClick={() => setUseCase(id)} className={"chip" + (useCase === id ? " chip-active" : "")} aria-pressed={useCase === id}>{t("useCase." + id)}</button>
                ))}
              </div>
            </div>
            <button type="button" className="btn btn-primary mt-6 w-full" onClick={() => router.push("/smart-build?budget=" + budget + "&useCase=" + useCase)}>
              {t("home.budget.generate")}<ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
