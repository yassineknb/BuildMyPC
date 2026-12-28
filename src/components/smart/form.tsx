"use client";

import { ArrowRight, RotateCcw, Sparkles, Wallet } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { USE_CASE_IDS } from "@/lib/types";
import type { MarketMode, UseCaseId } from "@/lib/types";
import { screenFor } from "@/lib/smart-build";
import type { CpuBrand, GpuBrand, SmartBuildInput, TargetResolution } from "@/lib/smart-build";
import { cn } from "@/lib/utils";

const MODES: MarketMode[] = ["new", "hybrid"];
const CPU_BRANDS: CpuBrand[] = ["any", "Intel", "AMD"];
const GPU_BRANDS: GpuBrand[] = ["any", "NVIDIA", "AMD"];
const RESOLUTIONS: TargetResolution[] = ["1080p", "1440p", "4k", "none"];

export function SmartForm({ value, onChange, onGenerate, pending }: { value: SmartBuildInput; onChange: (next: SmartBuildInput) => void; onGenerate: () => void; pending: boolean }) {
  const { t, nf,locale } = useI18n();
  const copy = {
    en:["Your PC","For everyday tasks, choose Office & study. For games, start with 1080p gaming if you’re unsure.","New only","New & used","Used listings cover only a few parts. We’ll use new parts for the rest.","Your budget covers the PC tower only.","Optional brand and screen preferences","We’ll pick the brands. Screen size in pixels only affects an included monitor.","Monitor, keyboard and mouse count toward your budget.","New parts only. You can check each seller before buying."],
    fr:["Votre PC","Pour le quotidien, choisissez Bureau & études. Pour jouer, commencez par le jeu en 1080p en cas de doute.","Neuf","Neuf et occasion","Seules quelques pièces existent en occasion. Les autres seront neuves.","Budget pour la tour seule","Marques et écran (facultatif)","Nous choisissons les marques. La résolution concerne uniquement l’écran inclus.","Écran, clavier et souris sont compris dans le budget.","Pièces neuves uniquement. Vous pourrez vérifier chaque offre avant achat."],
    ar:["حاسوبك","للمهام اليومية اختر المكتب والدراسة. للألعاب، ابدأ بدقة 1080p إذا كنت غير متأكد.","جديد فقط","جديد ومستعمل","بعض القطع فقط متاحة مستعملة. سنختار الباقي جديداً.","الميزانية للحاسوب وحده","تفضيلات الماركات والشاشة (اختياري)","سنختار الماركات. تؤثر الدقة فقط على الشاشة المضافة.","تشمل الميزانية الشاشة ولوحة المفاتيح والفأرة.","قطع جديدة فقط. يمكنك مراجعة كل متجر قبل الشراء."]
  }[locale];
  return (
    <form className="card !p-4 lg:sticky lg:top-20" onSubmit={e=>{e.preventDefault();onGenerate()}}>
      <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-[var(--primary-text)]" /><h2 className="text-[14px] font-[640] tracking-[-.02em]">{copy[0]}</h2></div>
      <div className="mt-4 space-y-3.5">
        <div className="smart-budget"><label className="label" htmlFor="smart-budget">{t("smart.budget")}</label><div className="relative"><Wallet className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" /><input id="smart-budget" type="number" required min={2000} max={100000} step={1} aria-describedby="budget-help" inputMode="numeric" value={value.budget||""} onChange={(event) => onChange({ ...value, budget: Number(event.target.value) })} className="input !ps-9 !text-[14px] font-semibold tabular-nums" /></div><div className="mt-1.5 grid grid-cols-3 gap-1">{[4000,6000,8000,10000,15000].map((amount) => <button key={amount} aria-pressed={value.budget===amount} type="button" onClick={() => onChange({ ...value, budget: amount })} className={cn("rounded-md border border-line px-1 min-h-10 text-[13px] font-medium text-subtle hover:border-[var(--primary)]/40 hover:text-foreground", value.budget === amount && "border-[var(--primary)]/40 bg-[var(--primary-soft)] text-[var(--primary-text)]")}>{nf(amount)}</button>)}</div><p id="budget-help" className="mt-2 text-[13px] text-muted">{{en:"Enter 2,000 to 100,000 MAD.",fr:"Saisissez entre 2 000 et 100 000 MAD.",ar:"أدخل مبلغاً بين 2,000 و100,000 درهم."}[locale]}</p></div>
        <label className="block"><span className="label">{t("smart.useCase")}</span><select value={value.useCase} onChange={(event) => onChange({ ...value, useCase: event.target.value as UseCaseId, resolution: screenFor(event.target.value as UseCaseId) })} className="select !text-[15px]">{USE_CASE_IDS.map((id) => <option key={id} value={id}>{t("useCase." + id)}</option>)}</select></label>
        <p className="text-sm text-muted">{copy[1]}</p>
        <div><span className="label">{t("smart.mode")}</span>
          <div className="segmented !flex !w-full">{MODES.map((mode,i) => <button key={mode} type="button" className="segmented-item !min-h-10 !flex-1 !text-[14px]" data-active={value.mode===mode} onClick={()=>onChange({...value,mode})} aria-pressed={value.mode===mode}>{copy[2+i]}</button>)}</div>
          <p className="mt-2 text-sm text-muted">{copy[value.mode==="new"?9:4]}</p>
        </div>
        <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-line bg-[var(--elevated)]/45 p-2.5"><input type="checkbox" checked={value.includePeripherals} onChange={(event) => onChange({ ...value, includePeripherals: event.target.checked })} className="mt-0.5 h-4 w-4 accent-[var(--primary)]" /><span className="text-[14px] font-medium leading-snug">{t("smart.peripherals")}</span></label>
        <p className="text-sm text-muted">{value.includePeripherals?copy[8]:copy[5]}</p>
        <details className="preferences">
          <summary>{copy[6]}</summary>
          <p className="my-3 text-sm text-muted">{copy[7]}</p>
        <div className="grid grid-cols-2 gap-2.5">
          <label className="block"><span className="label">{t("smart.cpuBrand")}</span><select value={value.cpuBrand} onChange={(event) => onChange({ ...value, cpuBrand: event.target.value as CpuBrand })} className="select !text-[15px]">{CPU_BRANDS.map((brand) => <option key={brand} value={brand}>{brand === "any" ? t("smart.none") : brand}</option>)}</select></label>
          <label className="block"><span className="label">{t("smart.gpuBrand")}</span><select value={value.gpuBrand} onChange={(event) => onChange({ ...value, gpuBrand: event.target.value as GpuBrand })} className="select !text-[15px]">{GPU_BRANDS.map((brand) => <option key={brand} value={brand}>{brand === "any" ? t("smart.none") : brand}</option>)}</select></label>
        </div>
          {value.includePeripherals && <label className="block"><span className="label">{t("smart.resolution")}</span><select value={value.resolution} onChange={(event) => onChange({ ...value, resolution: event.target.value as TargetResolution })} className="select !text-[15px]">{RESOLUTIONS.map((resolution) => <option key={resolution} value={resolution}>{resolution === "none" ? t("smart.none") : resolution}</option>)}</select></label>}
        </details>
      </div>
      <button type="submit" disabled={pending} className="btn btn-primary mt-4 w-full">{pending ? <RotateCcw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}{t("smart.generate")}<ArrowRight className="h-4 w-4 rtl:rotate-180" /></button>
    </form>
  );
}
