"use client";

import { ArrowRight, RotateCcw, Sparkles, Wallet } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { USE_CASE_IDS } from "@/lib/types";
import type { MarketMode, UseCaseId } from "@/lib/types";
import type { CpuBrand, GpuBrand, SmartBuildInput, TargetResolution } from "@/lib/smart-build";
import { cn } from "@/lib/utils";

const MODES: MarketMode[] = ["new", "used", "hybrid"];
const CPU_BRANDS: CpuBrand[] = ["any", "Intel", "AMD"];
const GPU_BRANDS: GpuBrand[] = ["any", "NVIDIA", "AMD"];
const RESOLUTIONS: TargetResolution[] = ["1080p", "1440p", "4k", "none"];

export function SmartForm({ value, onChange, onGenerate, pending }: { value: SmartBuildInput; onChange: (next: SmartBuildInput) => void; onGenerate: () => void; pending: boolean }) {
  const { t, nf } = useI18n();
  return (
    <div className="card !p-4 lg:sticky lg:top-20">
      <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-[var(--primary-text)]" /><h2 className="text-[14px] font-[640] tracking-[-.02em]">{t("smart.generate")}</h2></div>
      <div className="mt-4 space-y-3.5">
        <label className="block"><span className="label">{t("smart.budget")}</span><div className="relative"><Wallet className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" /><input type="number" min={2000} max={100000} step={500} value={value.budget} onChange={(event) => onChange({ ...value, budget: Number(event.target.value) })} className="input !ps-9 !text-[14px] font-semibold tabular-nums" /></div><div className="mt-1.5 grid grid-cols-4 gap-1">{[4000, 7000, 12000, 22000].map((amount) => <button key={amount} type="button" onClick={() => onChange({ ...value, budget: amount })} className={cn("rounded-md border border-line px-1 py-1 text-[8.5px] font-medium text-subtle hover:border-[var(--primary)]/40 hover:text-foreground", value.budget === amount && "border-[var(--primary)]/40 bg-[var(--primary-soft)] text-[var(--primary-text)]")}>{nf(amount)}</button>)}</div></label>
        <label className="block"><span className="label">{t("smart.useCase")}</span><select value={value.useCase} onChange={(event) => onChange({ ...value, useCase: event.target.value as UseCaseId })} className="select !text-[11.5px]">{USE_CASE_IDS.map((id) => <option key={id} value={id}>{t("useCase." + id)}</option>)}</select></label>
        <div><span className="label">{t("smart.mode")}</span><div className="segmented !flex !w-full">{MODES.map((mode) => <button key={mode} type="button" className="segmented-item !min-h-9 !flex-1 !text-[10px]" data-active={value.mode === mode} onClick={() => onChange({ ...value, mode })} aria-pressed={value.mode === mode}>{t("mode." + mode)}</button>)}</div><p className="mt-1.5 text-[9px] leading-relaxed text-subtle">{t("smart.demo")}</p></div>
        <div className="grid grid-cols-2 gap-2.5">
          <label className="block"><span className="label">{t("smart.cpuBrand")}</span><select value={value.cpuBrand} onChange={(event) => onChange({ ...value, cpuBrand: event.target.value as CpuBrand })} className="select !text-[10.5px]">{CPU_BRANDS.map((brand) => <option key={brand} value={brand}>{brand === "any" ? t("smart.none") : brand}</option>)}</select></label>
          <label className="block"><span className="label">{t("smart.gpuBrand")}</span><select value={value.gpuBrand} onChange={(event) => onChange({ ...value, gpuBrand: event.target.value as GpuBrand })} className="select !text-[10.5px]">{GPU_BRANDS.map((brand) => <option key={brand} value={brand}>{brand === "any" ? t("smart.none") : brand}</option>)}</select></label>
        </div>
        <label className="block"><span className="label">{t("smart.resolution")}</span><select value={value.resolution} onChange={(event) => onChange({ ...value, resolution: event.target.value as TargetResolution })} className="select !text-[11px]">{RESOLUTIONS.map((resolution) => <option key={resolution} value={resolution}>{resolution === "none" ? t("smart.none") : resolution}</option>)}</select></label>
        <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-line bg-[var(--elevated)]/45 p-2.5"><input type="checkbox" checked={value.includePeripherals} onChange={(event) => onChange({ ...value, includePeripherals: event.target.checked })} className="mt-0.5 h-3.5 w-3.5 accent-[var(--primary)]" /><span className="text-[10.5px] font-medium leading-snug">{t("smart.peripherals")}</span></label>
      </div>
      <button type="button" onClick={onGenerate} disabled={pending} className="btn btn-primary mt-4 w-full">{pending ? <RotateCcw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}{t("smart.generate")}<ArrowRight className="h-4 w-4 rtl:rotate-180" /></button>
    </div>
  );
}
