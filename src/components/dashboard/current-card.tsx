"use client";

import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";
import { makePartsList } from "@/lib/build-view";
import { useI18n, formatMad } from "@/lib/i18n";
import { computePricing } from "@/lib/pricing";
import { useBuildStore } from "@/lib/store";

export function CurrentBuildCard() {
  const { t, locale, nf } = useI18n();
  const current = useBuildStore((state) => state.current);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const pricing = computePricing(current.components, current.mode, overrides, current.budget ?? null);
  const rows = makePartsList(current.components, overrides);
  return (
    <section className="card overflow-hidden !p-0">
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3"><div><h2 className="section-title !text-[15px]">{t("dashboard.current")}</h2><p className="mt-0.5 text-[9px] text-subtle">{current.name} · {t("mode." + current.mode)}</p></div><Link href="/builder" className="btn btn-ghost btn-sm !h-7 !min-h-0 !text-[9px]">{t("dashboard.open")}<ArrowRight className="h-3 w-3 rtl:rotate-180" /></Link></div>
      {rows.length === 0 ? <div className="px-4 py-10 text-center"><Cpu className="mx-auto h-5 w-5 text-subtle" /><p className="mt-2 text-[12px] font-medium">{t("dashboard.noBuild")}</p><p className="mx-auto mt-1 max-w-[48ch] text-[10px] leading-relaxed text-muted">{t("dashboard.noBuildBody")}</p></div> : (
        <ul>{rows.slice(0, 7).map((row) => <li key={row.category} className="flex items-center justify-between gap-3 border-b border-line px-4 py-2 last:border-0"><div className="min-w-0"><p className="text-[8px] uppercase tracking-wider text-subtle">{t("category." + row.category)}</p><p className="truncate text-[10.5px] font-medium">{row.product.name}</p></div><div className="shrink-0 text-end"><p className="text-[10px] font-[640] tabular-nums">{row.price !== null ? formatMad(row.price, locale) : t("common.priceUnavailable")}</p><p className="text-[8px] text-subtle">{t("builder.condition." + row.condition)}</p></div></li>)}</ul>
      )}
      <div className="flex items-center justify-between gap-2 border-t border-line px-4 py-3"><div className="flex items-baseline gap-1"><span className="text-[18px] font-[650] tracking-[-.03em] tabular-nums">{pricing.knownPrices === 0 ? "—" : formatMad(pricing.total, locale)}</span><span className="text-[8.5px] text-subtle">· {nf(pricing.knownPrices)}/{nf(pricing.totalSlots)} {t("common.parts")}</span></div><Link href="/smart-build" className="btn btn-secondary btn-sm !h-8 !min-h-0 !text-[9.5px]">{t("smart.eyebrow")}<ArrowRight className="h-3 w-3 rtl:rotate-180" /></Link></div>
    </section>
  );
}