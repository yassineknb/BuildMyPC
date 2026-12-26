"use client";

import { Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { keySpecs } from "@/lib/specs";
import type { Product } from "@/lib/types";

const PERFORMANCE: Array<keyof Product["performance"]> = ["gaming", "productivity", "multitasking", "ai", "video", "render", "upgrade"];

export function ProductInformation({ product }: { product: Product }) {
  const { t, locale } = useI18n();
  const specs = keySpecs(product,locale);
  return (
    <>
      <section className="card !p-5"><h2 className="section-title !text-[16px]">{t("product.overview")}</h2><p className="mt-2 text-[12px] leading-relaxed text-muted">{product.description}</p><ul className="mt-3 grid gap-1.5 sm:grid-cols-2">{product.highlights.map((highlight) => <li key={highlight} className="flex items-start gap-2 text-[10.5px] leading-relaxed"><Check className="mt-0.5 h-3 w-3 shrink-0 text-[var(--success)]" />{highlight}</li>)}</ul></section>
      <section className="card overflow-hidden !p-0"><div className="border-b border-line px-5 py-4"><h2 className="section-title !text-[16px]">{t("product.specs")}</h2></div><dl className="grid sm:grid-cols-2">{[...specs, ...product.detailSpecs].map((spec, index, list) => <div key={spec.label + index} className={"flex items-start justify-between gap-3 border-line px-5 py-3 " + (index < list.length - 1 ? "border-b" : "")}><dt className="text-[10px] text-subtle">{spec.label}</dt><dd className="text-end text-[10.5px] font-medium">{spec.value}</dd></div>)}</dl></section>
      <section className="card !p-4"><h2 className="section-title !text-[16px]">{t("product.performance")}</h2><div className="mt-3 grid gap-2 sm:grid-cols-2">{PERFORMANCE.map((key) => <div key={key}><div className="flex items-center justify-between text-[9.5px]"><span className="text-muted">{t("performance." + key)}</span><span className="font-semibold tabular-nums">{product.performance[key]}<span className="text-[7.5px] font-normal text-subtle">/100</span></span></div><div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--elevated)]"><div className="h-full rounded-full" style={{ width: product.performance[key] + "%", background: product.color }} /></div></div>)}</div><p className="mt-3 text-[8.5px] leading-relaxed text-subtle">{t("common.scoresNote")}</p></section>
    </>
  );
}