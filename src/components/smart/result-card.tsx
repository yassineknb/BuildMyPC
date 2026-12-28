"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import { OfferStatus } from "../builder/offer-status";
import { soldOut } from "@/lib/market";
import { makePartsList } from "@/lib/build-view";
import {Benchmarks} from "../builder/benchmarks";import {useBuildStore} from "@/lib/store";
import { useI18n, formatMad } from "@/lib/i18n";
import type { SmartConfig } from "@/lib/smart-build";

export function SmartResultCard({ config, budget, onLoad, onRefresh }: { onRefresh: () => void; config: SmartConfig; budget: number; onLoad: (config: SmartConfig) => void }) {
  const { t, locale } = useI18n();
  const rows = makePartsList(config.components,useBuildStore(s=>s.priceOverrides));
  const compatTone = config.compatibility.status === "compatible" ? "success" : config.compatibility.status === "warnings" ? "warning" : config.compatibility.status === "insufficient" ? "muted" : "danger";
  const total = rows.reduce((sum,row) => sum + (row.price ?? 0), 0);
  const over=total>budget;
  const unavailable=rows.some(row=>soldOut(row.product.id,row.condition));
  const changed = total !== config.total;
  return (
    <article className="card !p-0">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-4">
        <div><h3 className="mt-1 text-[18px] font-[650] tracking-[-.035em]">{config.strategy === "performance" ? t("smart.strategy.performance") : config.strategy === "value" ? t("smart.strategy.value") : t("smart.strategy.reliability")}</h3><p className="mt-1 max-w-[52ch] text-sm leading-relaxed text-muted">{t("smart.strategy." + config.strategy + ".desc")}</p></div>
        <div className="text-end"><p className="text-[19px] font-[650] tracking-[-.03em]">{formatMad(total, locale)}</p><p className="text-sm text-subtle">{t("builder.summary.estimated")} · {budget > 0 ? Math.round((total / budget) * 100) : 0}%</p><div className="mt-1.5 flex justify-end gap-1"><span className={"badge !text-[13px] " + (compatTone === "success" ? "badge-success" : compatTone === "warning" ? "badge-warning" : compatTone === "muted" ? "badge-muted" : "badge-danger")}><ShieldCheck className="h-2.5 w-2.5" />{t("compat.status." + config.compatibility.status)}</span></div></div>
      </div>
      {unavailable && <p role="alert" className="p-4 text-[var(--warning)]">{{en:"A part just sold out. Refresh to find a replacement.",fr:"Une pièce est épuisée. Relancez la recherche pour la remplacer.",ar:"نفدت إحدى القطع. أعد البحث للعثور على بديل."}[locale]}</p>}
      {changed && !unavailable && <div role="status" className="px-4 pt-3 text-sm text-muted">
        {{en:"Same parts. Shop prices changed since the first estimate of",fr:"Les mêmes pièces ont changé de prix. Première estimation",ar:"تغيرت الأسعار وبقيت القطع كما هي. التقدير السابق"}[locale]} {formatMad(config.total,locale)}.
        <button className="btn btn-secondary btn-sm ms-2" onClick={onRefresh}>{{en:"Find new options",fr:"Recalculer les options",ar:"ابحث عن خيارات جديدة"}[locale]}</button>
      </div>}
      <p className="px-4 pt-3 text-sm">{["cpu","gpu","ram"].map(k=>rows.find(r=>r.category===k)?.product.name).filter(Boolean).join(" · ")}</p>
      <details className="p-4"><summary className="cursor-pointer text-sm font-semibold">{{en:"All parts & performance",fr:"Pièces et performances",ar:"القطع والأداء"}[locale]} ({rows.length})</summary>
      <div className="grid gap-3 pt-4">
        <div className="grid gap-2 md:grid-cols-2">
          {rows.map((row) => <div key={row.category} className="flex items-start justify-between gap-2 rounded-lg border border-line bg-[var(--elevated)]/35 px-2.5 py-1.5"><div className="min-w-0"><p className="text-[13px] text-subtle">{t("category." + row.category)}{row.condition === "used" ? " · " + t("builder.condition.used") : ""}</p><p className="text-[14px] font-medium" title={row.product.name}>{row.product.name}</p><OfferStatus row={row} /></div><p className="shrink-0 text-[13px] font-semibold tabular-nums">{row.price !== null ? formatMad(row.price, locale) : "—"}</p></div>)}
        </div>
        <div><Benchmarks id={config.components.gpu?.productId}/>{config.compatibility.issues.filter(i=>i.severity==="warning").map(i=><p key={i.id}>{t("compat."+i.code,i.params)}</p>)}</div></div></details>
 <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
        <p className={total>budget?"text-[var(--error)]":""}>{formatMad(Math.abs(budget-total),locale)} {total>budget?t("builder.summary.over"):{en:"left",fr:"restants",ar:"متبقي"}[locale]}</p>
        <button type="button" onClick={() => unavailable||over?onRefresh():onLoad(config)} className="btn btn-primary btn-sm shrink-0 !min-h-11 !text-[14px]">{unavailable||over?{en:"Find new options",fr:"Recalculer les options",ar:"ابحث عن خيارات جديدة"}[locale]:t("smart.load")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></button>
      </div>
    </article>
  );
}
