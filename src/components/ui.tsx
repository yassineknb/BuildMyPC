"use client";

import type { ReactNode } from "react";
import { FlaskConical, Info, Minus, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Confidence } from "@/lib/types";

export function DemoBadge({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  return (
    <span className="badge badge-warning" title={t("common.estimatedNote")}>
      <FlaskConical className="h-3 w-3" aria-hidden="true" />
      {compact ? t("common.demoEstimate") : t("common.demoBadge")}
    </span>
  );
}

export function ConfidenceBadge({ confidence }: { confidence: Confidence }) {
  const { t } = useI18n();
  const tone = confidence === "high" ? "success" : confidence === "medium" ? "warning" : "danger";
  return <span className={"badge badge-" + tone}>{t("common.confidence")} · {t("common.confidence." + confidence)}</span>;
}

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: ReactNode; description?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="text-[clamp(28px,4vw,42px)] font-[650] tracking-[-0.045em]">{title}</h1>
        {description && <p className="mt-3 max-w-[62ch] text-[13.5px] leading-relaxed text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5 no-print">{actions}</div>}
    </header>
  );
}

export function SectionHeading({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="section-heading">
      <div>
        <h2 className="section-title">{title}</h2>
        {description && <p className="section-sub">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value, hint, tone }: { label: string; value: ReactNode; hint?: ReactNode; tone?: "primary" | "success" | "warning" | "danger" }) {
  return (
    <div className="stat">
      <div className={cn("stat-value", tone === "primary" && "text-[var(--primary-text)]", tone === "success" && "text-[var(--success)]", tone === "warning" && "text-[var(--warning)]", tone === "danger" && "text-[var(--error)]")}>{value}</div>
      <div className="stat-label">{label}</div>
      {hint && <div className="mt-2 text-[11.5px] text-subtle">{hint}</div>}
    </div>
  );
}

export function EmptyState({ icon, title, description, action }: { icon?: ReactNode; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-14 text-center">
      {icon && <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary-text)]">{icon}</div>}
      <h3 className="text-[16px] font-[620]">{title}</h3>
      {description && <p className="mt-2 max-w-md text-[12.5px] leading-relaxed text-muted">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function InfoNote({ children, tone = "default", className }: { children: ReactNode; tone?: "default" | "warning" | "danger" | "success"; className?: string }) {
  const cls = tone === "warning" ? "callout-warning" : tone === "danger" ? "callout-danger" : tone === "success" ? "callout-success" : "";
  return (
    <div className={cn("callout", cls, className)} role={tone === "danger" ? "alert" : undefined}>
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

export function Stepper({ value, min = 0, max = 100, onChange, label }: { value: number; min?: number; max?: number; onChange: (value: number) => void; label: string }) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] p-1">
      <button type="button" className="btn btn-ghost h-6 w-6 min-h-0 rounded p-0" onClick={() => onChange(Math.max(min, value - 1))} aria-label={label + " −"}><Minus className="h-3 w-3" /></button>
      <span className="min-w-6 text-center text-[12px] font-semibold">{value}</span>
      <button type="button" className="btn btn-ghost h-6 w-6 min-h-0 rounded p-0" onClick={() => onChange(Math.min(max, value + 1))} aria-label={label + " +"}><Plus className="h-3 w-3" /></button>
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("relative h-6 w-11 shrink-0 rounded-full border transition-colors", checked ? "border-[var(--primary)] bg-[var(--primary)]" : "border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--muted)_14%,transparent)]")}
    >
      <span className={cn("absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-all", checked ? "left-[22px]" : "left-0.5")} aria-hidden="true" />
    </button>
  );
}
