"use client";

import { Check, Sparkles, Upload } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import type { UpgradePlan } from "@/lib/upgrade-advisor";

export function UpgradePlanPanel({ plan, onApply }: { plan: UpgradePlan | null; onApply: () => void }) {
  const { t, locale, nf } = useI18n();
  if (!plan) return <div className="rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-16 text-center"><Sparkles className="mx-auto h-6 w-6 text-subtle" /><p className="mt-3 text-[13px] font-medium">{t("upgrade.empty")}</p></div>;
  if (plan.suggestions.length === 0) return <div className="rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-12 text-center"><Check className="mx-auto h-6 w-6 text-[var(--success)]" /><p className="mt-3 text-[13px] font-medium">{t("upgrade.none")}</p><p className="mx-auto mt-1.5 max-w-[42ch] text-[10px] leading-relaxed text-muted">{t("upgrade.noneBody")}</p></div>;
  return (
    <div className="space-y-3">
      <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("upgrade.results")}</p><p className="mt-2 text-[13px] font-[630]">{t("upgrade.summary", { count: nf(plan.suggestions.length) })}</p><p className="mt-1.5 text-[9px] leading-relaxed text-subtle">{t("upgrade.heuristicNote")}</p></div>
      <div className="space-y-2">{plan.suggestions.map((suggestion, index) => <div key={suggestion.id} className="rounded-xl border border-line bg-[var(--surface)] p-3"><div className="flex items-start justify-between gap-2"><div><p className="text-[8px] uppercase tracking-wider text-subtle">{t("upgrade.priority", { rank: nf(index + 1) })} · {t("category." + suggestion.category)}</p><p className="mt-0.5 text-[11px] font-[630] leading-snug">{suggestion.product.name}</p></div><span className="badge badge-success !text-[8px]">{t("upgrade.recommended")}</span></div><div className="mt-2 flex items-center justify-between text-[10px]"><span className="text-subtle">{t("mode." + suggestion.condition)}</span><span className="font-[640] tabular-nums">{formatMad(suggestion.cost, locale)}</span></div></div>)}</div>
      <div className="card !p-4"><p className="flex justify-between text-[10px]"><span className="text-muted">{t("upgrade.total")}</span><span className="font-[640] tabular-nums">{formatMad(plan.totalCost, locale)}</span></p><p className="mt-1 flex justify-between text-[10px]"><span className="text-muted">{t("upgrade.remaining")}</span><span className="font-[640] tabular-nums text-[var(--success)]">{formatMad(plan.remaining, locale)}</span></p><button type="button" onClick={onApply} className="btn btn-primary btn-sm mt-3 w-full"><Upload className="h-3.5 w-3.5" />{t("upgrade.apply")}</button></div>
      <p className="px-1 text-[8.5px] leading-relaxed text-subtle">{t("upgrade.demo")} · {t("product.noSeller")}</p>
    </div>
  );
}