"use client";

import { Download, Share2, Trash2, Upload } from "lucide-react";
import { CORE_CATEGORIES, OPTIONAL_CATEGORIES, getProduct } from "@/lib/catalog";
import { analyzeCompatibility } from "@/lib/compatibility";
import { useI18n, formatMad } from "@/lib/i18n";
import { computePricing, resolveParts } from "@/lib/pricing";
import { DemoBadge } from "@/components/ui";
import type { Build, CategoryId, PriceOverride } from "@/lib/types";

const ORDER: CategoryId[] = [...CORE_CATEGORIES, ...OPTIONAL_CATEGORIES];

export function BuildCompareTable({ builds, overrides, onRemove, onLoad, onShare }: { builds: Build[]; overrides: Record<string, PriceOverride>; onRemove: (id: string) => void; onLoad: (build: Build) => void; onShare: (build: Build) => void }) {
  const { t, locale, nf } = useI18n();
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-[var(--surface)]">
      <table className="w-full min-w-[760px] border-collapse">
        <thead><tr className="border-b border-line"><th className="sticky start-0 z-10 bg-[var(--surface)] p-3 text-start text-[9px] uppercase tracking-wider text-subtle">{t("builds.parts")}</th>{builds.map((build) => <th key={build.id} className="min-w-[190px] border-s border-line p-3 text-start align-top"><div className="flex items-start justify-between gap-2"><div><p className="text-[12px] font-[630] leading-snug tracking-[-.02em]">{build.name}</p><p className="mt-0.5 text-[8.5px] text-subtle">{t("mode." + build.mode)}</p></div><button type="button" onClick={() => onRemove(build.id)} className="rounded p-1 text-subtle hover:text-[var(--danger)]" aria-label={t("builds.remove")}><Trash2 className="h-3 w-3" /></button></div><div className="mt-2 flex gap-1"><button type="button" onClick={() => onLoad(build)} className="btn btn-ghost btn-sm !h-7 !min-h-0 !px-1.5 !text-[8.5px]"><Upload className="h-2.5 w-2.5" />{t("builds.load")}</button><button type="button" onClick={() => onShare(build)} className="btn btn-ghost btn-sm !h-7 !min-h-0 !px-1.5 !text-[8.5px]"><Share2 className="h-2.5 w-2.5" /></button></div></th>)}</tr></thead>
        <tbody>
          <tr className="border-b border-line"><th className="sticky start-0 bg-[var(--surface)] p-3 text-start text-[10px] font-medium text-muted">{t("builds.total")}</th>{builds.map((build) => { const pricing = computePricing(build.components, build.mode, overrides, build.budget ?? null); return <td key={build.id} className="border-s border-line p-3"><p className="text-[14px] font-[650] tabular-nums">{pricing.knownPrices === 0 ? "—" : formatMad(pricing.total, locale)}</p><p className="mt-0.5 text-[8.5px] text-subtle">{pricing.knownPrices}/{pricing.totalSlots} {t("common.parts")}</p></td>; })}</tr>
          <tr className="border-b border-line"><th className="sticky start-0 bg-[var(--surface)] p-3 text-start text-[10px] font-medium text-muted">{t("builds.compat")}</th>{builds.map((build) => { const compat = analyzeCompatibility(resolveParts(build.components)); const tone = compat.status === "compatible" ? "badge-success" : compat.status === "warnings" ? "badge-warning" : compat.status === "incompatible" ? "badge-danger" : "badge-muted"; return <td key={build.id} className="border-s border-line p-3"><span className={"badge !text-[8px] " + tone}>{t("compat.status." + compat.status)}</span><p className="mt-1 text-[8.5px] leading-relaxed text-subtle">{t("shared.issueSummary", { errors: nf(compat.issues.filter((issue) => issue.severity === "error").length), warnings: nf(compat.issues.filter((issue) => issue.severity === "warning").length) })}</p></td>; })}</tr>
          <tr className="border-b border-line"><th className="sticky start-0 bg-[var(--surface)] p-3 text-start text-[10px] font-medium text-muted">{t("builds.budget")}</th>{builds.map((build) => { const pricing = computePricing(build.components, build.mode, overrides, build.budget ?? null); return <td key={build.id} className="border-s border-line p-3 text-[10.5px] tabular-nums">{build.budget ? formatMad(build.budget, locale) : "—"}{pricing.knownPrices < pricing.totalSlots ? <span className="ms-1 text-[8.5px] text-[var(--warning)]">({t("shared.partialBudgetShort")})</span> : pricing.budgetUsage !== null && <span className="ms-1 text-[8.5px] text-subtle">({Math.round(pricing.budgetUsage)}%)</span>}</td>; })}</tr>
          {ORDER.map((category) => <tr key={category} className="border-b border-line last:border-0"><th className="sticky start-0 bg-[var(--surface)] p-3 text-start text-[10px] font-medium text-muted">{t("category." + category + ".short")}</th>{builds.map((build) => { const selection = build.components[category]; const product = selection ? getProduct(selection.productId) : undefined; return <td key={build.id} className="border-s border-line p-3">{product ? <><p className="text-[10px] font-medium" title={product.name}>{product.name}</p><p className="mt-0.5 text-[8.5px] text-subtle">{selection?.condition === "used" ? t("builder.condition.used") : t("builder.condition.new")}</p></> : <span className="text-[10px] text-subtle">—</span>}</td>; })}</tr>)}
        </tbody>
      </table>
      <div className="flex items-center justify-between gap-2 border-t border-line p-3"><p className="flex items-center gap-1.5 text-[8.5px] text-subtle"><Download className="h-2.5 w-2.5" />{t("builds.demo")}</p><DemoBadge compact /></div>
    </div>
  );
}