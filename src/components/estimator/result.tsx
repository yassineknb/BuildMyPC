"use client";

import Link from "next/link";
import { ArrowRight, Calculator, Printer, RotateCcw, ShieldAlert } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { DemoBadge, EmptyState, InfoNote } from "@/components/ui";
import type { ConditionGrade, EstimateResult } from "@/lib/estimator";

export function EstimateResultPanel({ result, age, grade, onReset }: { result: EstimateResult | null; age: number; grade: ConditionGrade; onReset: () => void }) {
  const { t, locale, nf } = useI18n();
  if (!result || result.lines.length === 0) return <EmptyState icon={<Calculator className="h-5 w-5" />} title={t("estimator.empty")} description={t("estimator.formula")} />;
  return (
    <div className="space-y-3">
      <section className="card overflow-hidden !p-0"><div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3"><div><p className="eyebrow !text-[8.5px]">{t("estimator.titleResult")}</p><p className="mt-0.5 text-[9px] text-subtle">{t("estimator.covered", { covered: nf(result.covered), total: nf(result.total) })}</p></div><DemoBadge compact /></div><div className="p-4"><p className="text-[9px] uppercase tracking-wider text-subtle">{t("estimator.lowHigh")}</p><p className="mt-1.5 text-[clamp(24px,4vw,32px)] font-[660] tracking-[-.045em] tabular-nums">{formatMad(result.low, locale)} <span className="text-[14px] font-medium text-subtle">–</span> {formatMad(result.high, locale)}</p><p className="mt-3 flex flex-wrap items-center gap-2 text-[9px] text-subtle">{t("estimator.factors", { age: nf(result.ageFactor), grade: nf(result.gradeFactor) })}</p><div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[10px]"><span className="text-muted">{t("estimator.mid")}</span><span className="font-[650] tabular-nums">{formatMad(Math.round((result.low + result.high) / 2), locale)}</span></div><div className="mt-1.5 flex items-center justify-between text-[10px]"><span className="text-muted">{t("estimator.base")}</span><span className="tabular-nums text-subtle">{formatMad(result.base, locale)}</span></div></div></section>
      <section className="card overflow-hidden !p-0"><div className="border-b border-line px-4 py-3"><h2 className="text-[11.5px] font-[620]">{t("estimator.components")}</h2></div><ul>{result.lines.map((line) => <li key={line.category} className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 last:border-0"><div className="min-w-0"><p className="text-[8px] uppercase tracking-wider text-subtle">{t("category." + line.category)}</p><p className="truncate text-[10px] font-medium">{line.label}</p></div><div className="shrink-0 text-end"><p className="text-[10.5px] font-[640] tabular-nums">{formatMad(line.adjusted, locale)}</p><p className="text-[8px] text-subtle">{formatMad(line.base, locale)}</p></div></li>)}</ul></section>
      <div className="flex gap-2"><Link href="/builder" className="btn btn-primary btn-sm flex-1">{t("estimator.openBuilder")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link><button type="button" onClick={() => window.print()} className="btn btn-secondary btn-sm" aria-label={t("estimator.print")}><Printer className="h-3.5 w-3.5" /></button><button type="button" onClick={onReset} className="btn btn-ghost btn-sm" aria-label={t("estimator.reset")}><RotateCcw className="h-3.5 w-3.5" /></button></div>
      {result.covered < result.total && <InfoNote tone="warning"><ShieldAlert className="me-1.5 inline h-3.5 w-3.5" />{t("estimator.partial", { count: nf(result.total - result.covered) })}</InfoNote>}
      <InfoNote tone="warning"><ShieldAlert className="me-1.5 inline h-3.5 w-3.5" />{t("estimator.disclaimer")}</InfoNote>
      <p className="px-1 text-[8.5px] leading-relaxed text-subtle">{t("estimator.formula")}</p>
    </div>
  );
}