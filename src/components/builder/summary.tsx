"use client";

import { AlertTriangle, CheckCircle2, Download, Gauge, HardDriveDownload, Save, Share2, Wallet, Zap } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { computePricing, totalPriceRange } from "@/lib/pricing";
import type { Build, CategoryId } from "@/lib/types";
import { CATEGORY_IDS } from "@/lib/types";
import { CategoryIcon } from "@/components/category-icon";
import { CompatibilityPanel } from "@/components/compatibility-panel";
import { resolveParts } from "@/lib/pricing";
import { makePartsList } from "@/lib/build-view";
import { cn } from "@/lib/utils";

interface SummaryProps {
  build: Build;
  overrides: Record<string, import("@/lib/types").PriceOverride>;
  onEdit: (category: CategoryId) => void;
  onSave: () => void;
  onShare: () => void;
  onExport: (format: "csv" | "json") => void;
  className?: string;
}

export function BuildSummary({ build, overrides, onEdit, onSave, onShare, onExport, className }: SummaryProps) {
  const { t, locale, nf } = useI18n();
  const pricing = computePricing(build.components, build.mode, overrides, build.budget ?? null);
  const range = totalPriceRange(build.components, overrides);
  const parts = resolveParts(build.components);
  const rows = makePartsList(build.components, overrides);
  const usage = build.budget && build.budget > 0 && pricing.knownPrices > 0 ? Math.round((pricing.total / build.budget) * 100) : null;
  const remaining = build.budget != null ? build.budget - pricing.total : null;
  const selectedCount = rows.length;
  const missingPrices = Math.max(0, selectedCount - pricing.knownPrices);

  return (
    <aside className={cn("flex flex-col gap-3", className)} aria-label={t("builder.summary.title")}>
      <div className="card !p-0 overflow-hidden">
        <div className="border-b border-line p-4">
          <div className="flex items-start justify-between gap-2">
            <div><p className="eyebrow !text-[9px]">{t("builder.summary.title")}</p><p className="mt-1.5 text-[14px] font-[630] tracking-[-.02em]">{build.name}</p></div>
            <span className="badge badge-muted">{t("mode." + build.mode)}</span>
          </div>
          <div className="mt-4 flex items-end justify-between gap-2">
            <div><p className="text-[10px] text-subtle">{t("builder.summary.estimated")}</p><p className="mt-1 text-[clamp(25px,3vw,32px)] font-[660] leading-none tracking-[-.05em]">{pricing.knownPrices === 0 ? "—" : formatMad(pricing.total, locale)}</p></div>
            <span className="badge badge-warning">{t("common.demoEstimate")}</span>
          </div>
          {missingPrices > 0 && (
            <p className="mt-2 flex items-start gap-1.5 text-[9.5px] leading-relaxed text-[var(--warning)]"><AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />{t("builder.summary.partial", { known: nf(pricing.knownPrices), total: nf(selectedCount) })}</p>
          )}
          {range.complete && range.min != null && range.max != null && range.min !== range.max && (
            <p className="mt-2 text-[10.5px] text-subtle">{t("builder.summary.range")} · {formatMad(range.min, locale)} – {formatMad(range.max, locale)}</p>
          )}
          {missingPrices === 0 && pricing.savingsVsNew > 0 && (
            <p className="mt-2 flex items-center gap-1.5 text-[10.5px] text-[var(--success)]"><CheckCircle2 className="h-3 w-3" />{t("builder.summary.savings")} : {formatMad(pricing.savingsVsNew, locale)}</p>
          )}
        </div>

        {usage !== null && (
          <div className="border-b border-line px-4 py-3">
            <div className="flex items-center justify-between text-[10.5px]"><span className="flex items-center gap-1.5 text-muted"><Wallet className="h-3 w-3" />{t("builder.summary.budget")}</span><span className={cn("font-semibold", usage > 100 ? "text-[var(--error)]" : "text-[var(--success)]")}>{missingPrices > 0 ? "≈" : ""}{usage}%</span></div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--elevated)]" role="progressbar" aria-valuenow={Math.min(usage, 100)} aria-valuemin={0} aria-valuemax={100} aria-label={t("builder.summary.budget")}>
              <div className={cn("h-full rounded-full transition-[width] duration-500", usage > 100 ? "bg-[var(--error)]" : usage > 90 ? "bg-[var(--warning)]" : "bg-[var(--success)]")} style={{ width: Math.min(usage, 100) + "%" }} />
            </div>
            <div className="mt-1.5 flex justify-between text-[9.5px] text-subtle"><span>{formatMad(pricing.total, locale)}</span><span>{t("builder.budget")} {formatMad(build.budget ?? 0, locale)}</span></div>
            {remaining !== null && (missingPrices === 0 || remaining < 0) && <p className={cn("mt-2 text-[10.5px]", remaining < 0 ? "text-[var(--error)]" : "text-muted")}>{remaining < 0 ? t("builder.summary.over") : t("builder.summary.remaining")} : <strong className="font-semibold">{formatMad(Math.abs(remaining), locale)}</strong></p>}
          </div>
        )}

        <div className="grid grid-cols-2 divide-x divide-[var(--border)] border-b border-line rtl:divide-x-reverse">
          <div className="p-3"><p className="flex items-center gap-1 text-[9px] uppercase tracking-wide text-subtle"><Zap className="h-2.5 w-2.5" />{t("builder.summary.power")}</p><p className="mt-1 text-[14px] font-semibold">{missingPrices > 0 ? "≈ " : ""}{pricing.powerEstimate} W</p></div>
          <div className="p-3"><p className="flex items-center gap-1 text-[9px] uppercase tracking-wide text-subtle"><Gauge className="h-2.5 w-2.5" />{t("builder.summary.psu")}</p><p className="mt-1 text-[14px] font-semibold">{pricing.recommendedPsu} W</p></div>
        </div>

        <div className="p-3">
          <div className="mb-2 flex items-center justify-between"><p className="text-[9.5px] uppercase tracking-wide text-subtle">{t("builder.categories")}</p><span className="text-[9.5px] text-subtle">{selectedCount}/{CATEGORY_IDS.length}</span></div>
          {selectedCount === 0 ? <p className="rounded-lg border border-dashed border-[var(--border-strong)] p-3 text-[10.5px] leading-relaxed text-subtle">{t("builder.summary.empty")}</p> : (
            <ul className="space-y-0.5">
              {rows.map((row) => (
                <li key={row.category}>
                  <button type="button" onClick={() => onEdit(row.category)} className="group flex w-full items-center gap-2 rounded-lg px-1.5 py-1.5 text-start transition-colors hover:bg-[var(--elevated)]">
                    <span className="text-subtle"><CategoryIcon category={row.category} className="h-3.5 w-3.5" /></span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-[10.5px] font-medium">{row.product.name}</span><span className="block text-[8.5px] text-subtle">{t("category." + row.category)} · {t("builder.condition." + row.condition)}</span></span>
                    <span className="shrink-0 text-[10px] font-semibold tabular-nums">{row.price === null ? "—" : formatMad(row.price, locale)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <CompatibilityPanel parts={parts} compact />

      <div className="grid grid-cols-2 gap-2 no-print">
        <button type="button" onClick={onSave} className="btn btn-primary btn-sm"><Save className="h-3.5 w-3.5" />{t("common.save")}</button>
        <button type="button" onClick={onShare} className="btn btn-secondary btn-sm"><Share2 className="h-3.5 w-3.5" />{t("common.share")}</button>
        <button type="button" onClick={() => onExport("csv")} className="btn btn-ghost btn-sm"><Download className="h-3.5 w-3.5" />CSV</button>
        <button type="button" onClick={() => onExport("json")} className="btn btn-ghost btn-sm"><HardDriveDownload className="h-3.5 w-3.5" />JSON</button>
      </div>
      <p className="px-1 text-[9.5px] leading-relaxed text-subtle">{t("common.estimatedNote")} · {nf(selectedCount)} {t("builder.summary.parts")}</p>
    </aside>
  );
}