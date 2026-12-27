"use client";

import { AlertTriangle, CheckCircle2, Download, Gauge, HardDriveDownload, Save, Share2, Wallet, Zap } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { computePricing, totalPriceRange } from "@/lib/pricing";
import type { Build, CategoryId } from "@/lib/types";
import Link from "next/link";
import { useBuildStore } from "@/lib/store";
import { isSavedBuild, progressFor } from "@/lib/build-view";
import { OfferStatus } from "./offer-status";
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
  const saved = useBuildStore(s=>isSavedBuild(build,s.savedBuilds));
  const progress = progressFor(build);
  const next = progress.next;
  const copy = {
    en:["Main parts","Extras","Change","Next","Check each shop for the exact model, price and stock. Choose Change to find a replacement.","Saved in this browser","View saved PCs","Save this PC","Delivery, assembly and operating system costs are separate.","Download parts list","Build file"],
    fr:["Pièces principales","Options","Changer","Suivant","Vérifiez le modèle, le prix et le stock chez chaque vendeur. Choisissez Changer pour remplacer une pièce.","Enregistré dans ce navigateur","Mes PC enregistrés","Enregistrer ce PC","Livraison, montage et système d’exploitation en supplément.","Liste des pièces","Fichier du PC"],
    ar:["القطع الأساسية","إضافات","تغيير","التالي","تأكد من الموديل والسعر والتوفر لدى كل متجر. اضغط على تغيير لاختيار بديل.","محفوظ في هذا المتصفح","عرض الأجهزة المحفوظة","احفظ هذا الحاسوب","التوصيل والتركيب ونظام التشغيل بتكلفة منفصلة.","تحميل قائمة القطع","ملف التجميعة"]
  }[locale];
  const missingPrices = Math.max(0, selectedCount - pricing.knownPrices);

  return (
    <aside className={cn("flex flex-col gap-3", className)} aria-label={t("builder.summary.title")}>
      <div className="card !p-0 overflow-hidden">
        <div className="border-b border-line p-4">
          <div className="flex items-start justify-between gap-2">
            <div><p className="eyebrow text-[13px]">{t("builder.summary.title")}</p><p className="mt-1.5 text-[14px] font-[630] tracking-[-.02em]">{build.name}</p></div>
            <span className="badge badge-muted">{t("mode." + build.mode)}</span>
          </div>
          <div className="mt-4 flex items-end justify-between gap-2">
            <div><p className="text-[13px] text-subtle">{t("builder.summary.estimated")}</p><p className="mt-1 text-[clamp(25px,3vw,32px)] font-[660] leading-none tracking-[-.05em]">{pricing.knownPrices === 0 ? "—" : formatMad(pricing.total, locale)}</p></div>

          </div>
          {missingPrices > 0 && (
            <p className="mt-2 flex items-start gap-1.5 text-[13px] leading-relaxed text-[var(--warning)]"><AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />{t("builder.summary.partial", { known: nf(pricing.knownPrices), total: nf(selectedCount) })}</p>
          )}
          {range.complete && range.min != null && range.max != null && range.min !== range.max && (
            <p className="mt-2 text-[13px] text-subtle">{t("builder.summary.range")} · {formatMad(range.min, locale)} – {formatMad(range.max, locale)}</p>
          )}
          {missingPrices === 0 && pricing.savingsVsNew > 0 && (
            <p className="mt-2 flex items-center gap-1.5 text-[13px] text-[var(--success)]"><CheckCircle2 className="h-3 w-3" />{t("builder.summary.savings")} : {formatMad(pricing.savingsVsNew, locale)}</p>
          )}
        </div>

        {usage !== null && (
          <div className="border-b border-line px-4 py-3">
            <div className="flex items-center justify-between text-[13px]"><span className="flex items-center gap-1.5 text-muted"><Wallet className="h-3 w-3" />{t("builder.summary.budget")}</span><span className={cn("font-semibold", usage > 100 ? "text-[var(--error)]" : "text-[var(--success)]")}>{missingPrices > 0 ? "≈" : ""}{usage}%</span></div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--elevated)]" role="progressbar" aria-valuenow={Math.min(usage, 100)} aria-valuemin={0} aria-valuemax={100} aria-label={t("builder.summary.budget")}>
              <div className={cn("h-full rounded-full transition-[width] duration-500", usage > 100 ? "bg-[var(--error)]" : usage > 90 ? "bg-[var(--warning)]" : "bg-[var(--success)]")} style={{ width: Math.min(usage, 100) + "%" }} />
            </div>
            <div className="mt-1.5 flex justify-between text-[13px] text-subtle"><span>{formatMad(pricing.total, locale)}</span><span>{t("builder.budget")} {formatMad(build.budget ?? 0, locale)}</span></div>
            {remaining !== null && (missingPrices === 0 || remaining < 0) && <p className={cn("mt-2 text-[13px]", remaining < 0 ? "text-[var(--error)]" : "text-muted")}>{remaining < 0 ? t("builder.summary.over") : t("builder.summary.remaining")} : <strong className="font-semibold">{formatMad(Math.abs(remaining), locale)}</strong></p>}
            {remaining !== null && remaining < 0 && <Link className="btn btn-secondary mt-2 w-full" href={{
              pathname:"/smart-build",
              query:{budget:build.budget,mode:build.mode,useCase:build.useCase??"gaming-1080p",
                peripherals:build.components.monitor && build.components.keyboard && build.components.mouse ? "1":"0"}
            }}>
              {{en:"Find options within my budget",fr:"Rechercher dans mon budget",ar:"ابحث ضمن ميزانيتي"}[locale]}
            </Link>}
          </div>
        )}

        <div className="grid grid-cols-2 divide-x divide-[var(--border)] border-b border-line rtl:divide-x-reverse">
          <div className="p-3"><p className="flex items-center gap-1 text-[13px] uppercase tracking-wide text-subtle"><Zap className="h-2.5 w-2.5" />{t("builder.summary.power")}</p><p className="mt-1 text-[14px] font-semibold">{missingPrices > 0 ? "≈ " : ""}{pricing.powerEstimate} W</p></div>
          <div className="p-3"><p className="flex items-center gap-1 text-[13px] uppercase tracking-wide text-subtle"><Gauge className="h-2.5 w-2.5" />{t("builder.summary.psu")}</p><p className="mt-1 text-[14px] font-semibold">{pricing.recommendedPsu} W</p></div>
        </div>

        {selectedCount>0 && <div className="px-4 pt-3"><Link className="btn btn-primary w-full" href="/shop">{{en:"Compare shops & get a quote",fr:"Comparer et demander un devis",ar:"قارن المتاجر واطلب عرض سعر"}[locale]} →</Link></div>}
        <section className="checklist">
          <h3>{copy[0]} · {progress.chosen}/{progress.required}{progress.extras>0 && "  +  "+progress.extras+" "+copy[1]}</h3>
          {next && <button className="btn btn-secondary w-full mt-2" onClick={()=>onEdit(next)}>{copy[3]} · {t("category."+next)} →</button>}
          {selectedCount>0 && <><p>{copy[4]}</p>
            <ul>{rows.map(row=><li key={row.category}>
              <img src={"/parts/"+row.product.id+".webp"} alt=""/>
              <div>
                <p>{t("category."+row.category)} · {t("builder.condition."+row.condition)}</p>
                <strong>{row.product.name}</strong>
                <OfferStatus row={row} link />
              </div>
              <div className="text-end">
                <bdi>{row.price===null?"—":formatMad(row.price,locale)}</bdi>
                <button type="button" onClick={()=>onEdit(row.category)} aria-label={copy[2]+" · "+t("category."+row.category)}>{copy[2]}</button>
              </div>
            </li>)}</ul>
            <p>{copy[8]}</p></>}
        </section>
      </div>

      <CompatibilityPanel parts={parts} onEdit={onEdit} compact />

      {selectedCount>0 && <><div className="review-actions no-print">
        {saved?<div role="status"><span><CheckCircle2 size={16}/> {copy[5]}</span><Link href="/saved">{copy[6]} →</Link></div>:<button type="button" onClick={onSave} className="btn btn-primary w-full"><Save size={16}/>{copy[7]}</button>}
      </div><div className="grid grid-cols-2 gap-2 no-print">
        <button type="button" onClick={onShare} className="btn btn-secondary btn-sm col-span-2"><Share2 className="h-3.5 w-3.5" />{t("common.share")}</button>
        <button type="button" onClick={() => onExport("csv")} className="btn btn-ghost btn-sm !whitespace-normal"><Download className="h-3.5 w-3.5" />{copy[9]} (CSV)</button>
        <button type="button" onClick={() => onExport("json")} className="btn btn-ghost btn-sm !whitespace-normal"><HardDriveDownload className="h-3.5 w-3.5" />{copy[10]} (JSON)</button>
      </div>
      </>}
    </aside>
  );
}
