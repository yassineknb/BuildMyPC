"use client";

import { RotateCcw, Wallet } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { USE_CASE_IDS } from "@/lib/types";
import type { Build, MarketMode, UseCaseId } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  build: Build;
  onName: (name: string) => void;
  onMode: (mode: MarketMode) => void;
  onBudget: (budget: number | null) => void;
  onUseCase: (useCase: UseCaseId | null) => void;
  onReset: () => void;
}

const modes: MarketMode[] = ["new", "used", "hybrid"];

export function BuilderToolbar({ build, onName, onMode, onBudget, onUseCase, onReset }: Props) {
  const { t } = useI18n();
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow-soft)]">
      <div className="grid gap-3 xl:grid-cols-[minmax(180px,1.2fr)_auto_auto_minmax(170px,1fr)_auto] xl:items-end">
        <div>
          <label htmlFor="build-name" className="label">{t("builder.summary.title")}</label>
          <input id="build-name" value={build.name} onChange={(event) => onName(event.target.value)} maxLength={64} className="input !h-9 !py-1.5 !text-[12.5px] font-medium" placeholder="Mon build" />
        </div>
        <div>
          <p className="label">{t("builder.mode")}</p>
          <div className="segmented" role="group" aria-label={t("builder.mode")}>
            {modes.map((mode) => (
              <button key={mode} type="button" className="segmented-item !min-h-9 !text-[10.5px]" data-active={build.mode === mode} onClick={() => onMode(mode)} aria-pressed={build.mode === mode}>{t("mode." + mode)}</button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="build-budget" className="label">{t("builder.budget")}</label>
          <div className="relative">
            <Wallet className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" aria-hidden="true" />
            <input id="build-budget" type="number" min={2000} max={100000} step={500} value={build.budget ?? ""} onChange={(event) => onBudget(event.target.value ? Math.max(0, Number(event.target.value)) : null)} className="input !h-9 !py-1.5 !ps-8 !text-[12px] tabular-nums" placeholder="—" />
          </div>
        </div>
        <div>
          <label htmlFor="build-usecase" className="label">{t("builder.useCase")}</label>
          <select id="build-usecase" value={build.useCase ?? ""} onChange={(event) => onUseCase((event.target.value || null) as UseCaseId | null)} className="select !h-9 !py-1.5 !text-[11.5px]">
            <option value="">—</option>
            {USE_CASE_IDS.map((id) => <option key={id} value={id}>{t("useCase." + id)}</option>)}
          </select>
        </div>
        <button type="button" onClick={onReset} className="btn btn-ghost btn-sm !h-9 text-subtle" aria-label={t("common.reset")}><RotateCcw className="h-3.5 w-3.5" /><span className="xl:hidden">{t("common.reset")}</span></button>
      </div>
      <p className={cn("mt-2.5 px-0.5 text-[9.5px] leading-relaxed text-subtle")}>{t("builder.changeMode")}</p>
    </div>
  );
}
