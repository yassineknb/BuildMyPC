"use client";

import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { analyzeCompatibility } from "@/lib/compatibility";
import type { Parts } from "@/lib/compatibility";
import { useI18n } from "@/lib/i18n";
import type {CategoryId} from "@/lib/types";
import { cn } from "@/lib/utils";

const icons = { error: XCircle, warning: AlertTriangle, info: Info };
const tones = { error: "text-[var(--error)]", warning: "text-[var(--warning)]", info: "text-[var(--secondary)]" };

export function CompatibilityPanel({ parts, onEdit, compact = false, showTitle = true }: { parts: Parts; onEdit?:(category:CategoryId)=>void; compact?: boolean; showTitle?: boolean }) {
  const { t,locale } = useI18n();
  const result = analyzeCompatibility(parts);
  const statusTone = result.status === "compatible" ? "badge-success" : result.status === "incompatible" ? "badge-danger" : result.status === "insufficient" ? "badge-muted" : "badge-warning";
  const statusKey = result.status === "compatible" ? "compatible" : result.status === "incompatible" ? "incompatible" : result.status === "insufficient" ? "insufficient" : "warnings";
  const errors = result.issues.filter((entry) => entry.severity === "error").length;
  const warnings = result.issues.filter((entry) => entry.severity === "warning").length;
  const missing = result.issues.filter((entry) => entry.code === "missing_component").length;

  return (
    <div className={cn("rounded-xl border border-line bg-[var(--elevated)]/40", compact ? "p-3" : "p-4")}>
      <div className="flex items-center justify-between gap-3">
        {showTitle ? <p className="text-[15px] font-[620] tracking-[-.01em]">{t("compat.title")}</p> : <span />}
        <span className={"badge " + statusTone}>{t("compat.status." + statusKey)}</span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[13px] font-medium">
        <span className={cn("rounded-md border px-2 py-1", errors > 0 ? "border-[color-mix(in_srgb,var(--error)_28%,transparent)] bg-[var(--error-soft)] text-[var(--error)]" : "border-line bg-[var(--surface)] text-subtle")}>{errors} {t("compat.errorsShort")}</span>
        <span className={cn("rounded-md border px-2 py-1", warnings > 0 ? "border-[color-mix(in_srgb,var(--warning)_28%,transparent)] bg-[var(--warning-soft)] text-[var(--warning)]" : "border-line bg-[var(--surface)] text-subtle")}>{warnings} {t("compat.warningsShort")}</span>
        <span className="rounded-md border border-line bg-[var(--surface)] px-2 py-1 text-subtle">{missing} {t("compat.missingShort")}</span>
      </div>
      {result.issues.length === 0 ? (
        <p className="mt-2 flex items-start gap-2 text-[14px] leading-relaxed text-[var(--success)]"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />{t("compat.none")}</p>
      ) : (
        <ul className={cn("mt-3 space-y-2", compact && "max-h-56 overflow-y-auto pe-1")}>
          {result.issues.map((issue) => {
            const Icon = icons[issue.severity];
            const params = { ...(issue.params ?? {}) } as Record<string, string | number>;
            if (issue.code === "missing_component" && params.category) params.category = t("category." + String(params.category));
            const key = "compat." + issue.code;
            const message = t(key, params);
            const category=issue.category;
            return (
              <li key={issue.id} className="flex items-start gap-2">
                <Icon className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", tones[issue.severity])} aria-hidden="true" />
                <span className="text-[14px] leading-relaxed text-muted">{message === key ? t("compat.issues", { count: 1 }) : message}
                  {onEdit && category!=="system" && issue.code!=="bios_check" &&
                    <button className="block min-h-10 text-start font-semibold text-[var(--primary-text)] underline" onClick={()=>onEdit(category)} type="button">
                     {{en:"Choose",fr:"Choisir",ar:"اختر"}[locale]} · {t("category."+category)} →
                    </button>}
                </span>
              </li>
            );
          })}
        </ul>
      )}
      <details className="mt-3 border-t border-line pt-2.5">
        <summary className="cursor-pointer list-none text-[13px] font-medium text-subtle marker:hidden hover:text-foreground">{t("compat.limitationsTitle")}</summary>
        <p className="mt-1.5 text-[13px] leading-relaxed text-subtle">{t("compat.limitations")}</p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-subtle">{t("compat.scoreNote")}</p>
      </details>
    </div>
  );
}