"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import { makePartsList } from "@/lib/build-view";
import { useI18n, formatMad } from "@/lib/i18n";
import type { SmartConfig } from "@/lib/smart-build";

export function SmartResultCard({ config, budget, onLoad }: { config: SmartConfig; budget: number; onLoad: (config: SmartConfig) => void }) {
  const { t, locale } = useI18n();
  const rows = makePartsList(config.components);
  const compatTone = config.compatibility.status === "compatible" ? "success" : config.compatibility.status === "warnings" ? "warning" : config.compatibility.status === "insufficient" ? "muted" : "danger";
  const warningCount = config.compatibility.issues.filter((issue) => issue.severity === "warning").length;
  return (
    <article className="card !p-0">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-4">
        <div><p className="eyebrow !text-[8.5px]">{t("smart.strategy." + config.strategy)}</p><h3 className="mt-1 text-[18px] font-[650] tracking-[-.035em]">{config.strategy === "performance" ? t("smart.strategy.performance") : config.strategy === "value" ? t("smart.strategy.value") : t("smart.strategy.reliability")}</h3><p className="mt-1 max-w-[52ch] text-[10px] leading-relaxed text-muted">{t("smart.strategy." + config.strategy + ".desc")}</p></div>
        <div className="text-end"><p className="text-[19px] font-[650] tracking-[-.03em]">{formatMad(config.total, locale)}</p><p className="text-[8.5px] text-subtle">{t("builder.summary.estimated")} · {budget > 0 ? Math.round((config.total / budget) * 100) : 0}%</p><div className="mt-1.5 flex justify-end gap-1"><span className={"badge !text-[8px] " + (compatTone === "success" ? "badge-success" : compatTone === "warning" ? "badge-warning" : compatTone === "muted" ? "badge-muted" : "badge-danger")}><ShieldCheck className="h-2.5 w-2.5" />{t("compat.status." + config.compatibility.status)}</span></div></div>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-[1fr_130px]">
        <div className="grid gap-1.5 sm:grid-cols-2">
          {rows.map((row) => <div key={row.category} className="flex items-start justify-between gap-2 rounded-lg border border-line bg-[var(--elevated)]/35 px-2.5 py-1.5"><div className="min-w-0"><p className="text-[7.5px] uppercase tracking-wider text-subtle">{t("category." + row.category + ".short")}{row.condition === "used" ? " · " + t("builder.condition.used") : ""}</p><p className="truncate text-[10px] font-medium" title={row.product.name}>{row.product.name}</p></div><p className="shrink-0 text-[9.5px] font-semibold tabular-nums">{row.price !== null ? formatMad(row.price, locale) : "—"}</p></div>)}
        </div>
        <div className="space-y-2">
          <div className="rounded-lg border border-[var(--primary)]/20 bg-[var(--primary-soft)] p-2.5"><p className="text-[8px] uppercase tracking-wider text-[var(--primary-text)]">{t("smart.index")}</p><p className="mt-0.5 text-[20px] font-[650] tracking-[-.04em] text-[var(--primary-text)]">{config.efficiencyScore}<span className="text-[10px] font-medium text-subtle">/100</span></p><div className="mt-1 h-1 overflow-hidden rounded-full bg-[var(--surface)]"><div className="h-full rounded-full bg-[var(--primary)]" style={{ width: Math.max(0, Math.min(100, config.efficiencyScore)) + "%" }} /></div><p className="mt-1.5 text-[7.5px] leading-relaxed text-subtle">{t("smart.indexNote")}</p><p className="mt-1.5 border-t border-[var(--primary)]/15 pt-1.5 text-[8px] font-medium text-[var(--primary-text)]">{t("smart.usageScore", { score: config.useCaseScore })}</p><p className="mt-0.5 text-[7.5px] leading-relaxed text-subtle">{t("smart.usageNote")}</p></div>
          <div className="rounded-lg border border-line bg-[var(--elevated)] p-2.5"><p className="text-[8px] uppercase tracking-wider text-subtle">{t("smart.watch")}</p><p className="mt-0.5 text-[14px] font-[640] tracking-[-.02em]">{warningCount}</p><p className="mt-1 text-[7.5px] leading-relaxed text-subtle">{warningCount > 0 ? t("smart.watchNote") : t("smart.noWarnings")}</p></div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
        <p className="text-[8.5px] leading-relaxed text-subtle">{t("smart.resultsHint")}</p>
        <button type="button" onClick={() => onLoad(config)} className="btn btn-primary btn-sm shrink-0 !h-9 !min-h-0 !text-[10.5px]">{t("smart.load")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></button>
      </div>
    </article>
  );
}