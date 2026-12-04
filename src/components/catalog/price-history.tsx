"use client";

import { useId } from "react";
import { useI18n, formatMad } from "@/lib/i18n";
import { DemoBadge } from "@/components/ui";
import type { Product } from "@/lib/types";

export function ProductPriceHistory({ product }: { product: Product }) {
  const { t, locale } = useI18n();
  const gradientId = "price-history-" + useId().replaceAll(":", "");
  const series = product.price.history.map((point, index) => ({ ...point, index })).filter((point) => point.newPrice !== null);
  if (series.length < 2) return null;
  const values = series.map((point) => point.newPrice as number);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const x = (index: number) => 8 + (index / Math.max(1, series.length - 1)) * 324;
  const y = (value: number) => 100 - ((value - min) / Math.max(1, max - min)) * 76;
  const path = series.map((point, index) => (index === 0 ? "M" : "L") + x(index).toFixed(1) + " " + y(point.newPrice as number).toFixed(1)).join(" ");
  return (
    <div className="card !p-4">
      <div className="flex items-start justify-between gap-2"><div><p className="eyebrow !text-[8.5px]">{t("product.priceHistory")}</p><p className="mt-1 text-[12px] font-medium">{formatMad(min, locale)} – {formatMad(max, locale)}</p></div><DemoBadge compact /></div>
      <svg viewBox="0 0 340 118" className="mt-3 w-full" role="img" aria-label={t("product.priceHistory")}>
        <title>{t("product.priceHistory")}</title>
        <defs><linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--primary)" stopOpacity=".3" /><stop offset="1" stopColor="var(--primary)" stopOpacity="0" /></linearGradient></defs>
        <g stroke="var(--border)" strokeDasharray="3 5"><path d="M8 30h324M8 62h324M8 94h324" /></g>
        <path d={path + " L" + x(series.length - 1) + " 108 L8 108 Z"} fill={"url(#" + gradientId + ")"} />
        <path d={path} fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={x(series.length - 1)} cy={y(series[series.length - 1].newPrice as number)} r="3.5" fill="var(--secondary)" stroke="var(--surface)" strokeWidth="2" />
      </svg>
      <div className="mt-1 flex justify-between text-[8.5px] text-subtle"><span>{series[0].date.slice(0, 7)}</span><span>{series[series.length - 1].date.slice(0, 7)}</span></div>
      <p className="mt-2 text-[8.5px] leading-relaxed text-subtle">{t("product.historyNote")}</p>
    </div>
  );
}