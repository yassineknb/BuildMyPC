"use client";

import { Check, Copy, Download, GitCompareArrows, Share2, Trash2, Upload } from "lucide-react";
import { analyzeCompatibility } from "@/lib/compatibility";
import { useI18n, formatMad } from "@/lib/i18n";
import { computePricing, resolveParts } from "@/lib/pricing";
import type { Build, PriceOverride } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  build: Build; selected: boolean; disabled: boolean; overrides: Record<string, PriceOverride>;
  onLoad: (build: Build) => void; onDelete: (build: Build) => void; onDuplicate: (build: Build) => void;
  onShare: (build: Build) => void; onExport: (build: Build) => void; onToggleCompare: (id: string) => void;
}

export function SavedBuildCard({ build, selected, disabled, overrides, onLoad, onDelete, onDuplicate, onShare, onExport, onToggleCompare }: Props) {
  const { t, locale, nf } = useI18n();
  const pricing = computePricing(build.components, build.mode, overrides, build.budget ?? null);
  const compat = analyzeCompatibility(resolveParts(build.components));
  const tone = compat.status === "compatible" ? "badge-success" : compat.status === "warnings" ? "badge-warning" : compat.status === "incompatible" ? "badge-danger" : "badge-muted";
  const updated = new Date(build.updatedAt).toLocaleDateString(locale === "ar" ? "ar-MA" : locale === "en" ? "en-MA" : "fr-MA", { day: "numeric", month: "short" });
  return (
    <article className={cn("card !p-0", selected && "border-[var(--primary)]/50")}>
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line p-4">
        <div className="min-w-0"><h2 className="text-[16px] font-[630] tracking-[-.02em]">{build.name}</h2><p className="mt-0.5 text-[8.5px] text-subtle">{t("mode." + build.mode)} · {t("saved.updated", { date: updated })}</p></div>
        <div className="flex shrink-0 items-center gap-1">{build.budget && <span className={"badge !text-[12px] " + (build.budget && pricing.total > build.budget ? "badge-danger" : "badge-muted")}>{{en:"Budget",fr:"Budget",ar:"الميزانية"}[locale]} · {formatMad(build.budget, locale)}</span>}<span className={"badge !text-[12px] " + tone}>{t("compat.status." + compat.status)}</span></div>
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <div><p className="text-[8.5px] uppercase tracking-wider text-subtle">{t("builds.total")}</p><p className="mt-1 text-[20px] font-[650] tracking-[-.04em] tabular-nums">{pricing.knownPrices === 0 ? "—" : formatMad(pricing.total, locale)}</p><p className="mt-0.5 text-[8.5px] text-subtle">{t("saved.parts", { known: nf(pricing.knownPrices), total: nf(pricing.totalSlots) })}</p></div>
      </div>
      <div className="grid grid-cols-2 gap-1.5 border-t border-line p-3">
        <button type="button" onClick={() => onLoad(build)} className="btn btn-primary btn-sm !h-8 !min-h-0 !text-[13px]"><Upload className="h-3 w-3" />{t("saved.load")}</button>
        <button type="button" onClick={() => onToggleCompare(build.id)} disabled={disabled} aria-pressed={selected} className="btn btn-secondary btn-sm !h-8 !min-h-0 !text-[13px]"><GitCompareArrows className="h-3 w-3" />{selected ? <Check className="h-3 w-3" /> : null}{t("saved.compare")}</button>
        <button type="button" onClick={() => onDuplicate(build)} className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[9.5px]"><Copy className="h-3 w-3" />{t("saved.duplicate")}</button>
        <button type="button" onClick={() => onShare(build)} className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[9.5px]"><Share2 className="h-3 w-3" />{t("saved.share")}</button>
        <button type="button" onClick={() => onExport(build)} className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[9.5px]"><Download className="h-3 w-3" />{t("saved.export")}</button>
        <button type="button" onClick={() => onDelete(build)} className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[9.5px] text-subtle hover:text-[var(--danger)]"><Trash2 className="h-3 w-3" />{t("saved.delete")}</button>
      </div>
    </article>
  );
}