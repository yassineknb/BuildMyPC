"use client";
import {MarketCard} from "../market-card";

import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { effectivePrice } from "@/lib/pricing";
import { keySpecs } from "@/lib/specs";
import { CategoryIcon } from "@/components/category-icon";
import type { PriceOverride, Product } from "@/lib/types";

export function CatalogTile({ product, primary, price, showBoth, onlyStock, overrides, onAdd }: {
  product: Product; primary: "new"|"used"; price: number; showBoth: boolean; onlyStock: boolean; overrides: Record<string, PriceOverride>; onAdd: () => void }) {
  const { t, locale } = useI18n();
  const primaryIsUsed = primary === "used";
  const otherPrice = effectivePrice(product, primaryIsUsed ? "new" : "used", overrides);
  return (
    <article className="card group flex flex-col !p-0 transition-all hover:border-[var(--border-strong)]">
      <div className="flex items-start justify-between gap-2 p-4 pb-0">
        <span className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-[var(--elevated)]" style={{ color: product.color }}><CategoryIcon category={product.category} className="h-3.5 w-3.5" /></span>
          <span className="truncate text-[9px] font-medium uppercase tracking-wider text-subtle">{product.brand} · {product.generation}</span>
        </span>
        <span className="badge badge-neutral shrink-0 !text-[13px]">{t("category." + product.category + ".short")}</span>
      </div>
      <MarketCard product={product} condition={showBoth ? undefined : primary} onlyStock={onlyStock} override={!!overrides[product.id]}/>
<div className="flex flex-1 flex-col p-4 pt-2">
        <Link href={"/catalog/" + product.slug} className="inline-flex min-h-6 items-center text-[13.5px] font-[630] leading-snug tracking-[-.02em] hover:text-[var(--primary-text)]">{product.name}</Link>
        <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-muted">{product.tagline}</p>
        <dl className="mt-2.5 grid grid-cols-2 gap-1.5">{keySpecs(product,locale).slice(0, 2).map((spec) => <div key={spec.label} className="rounded-md border border-line bg-[var(--elevated)]/40 px-2 py-1"><dt className="text-subtle">{spec.label}</dt><dd className="font-medium">{spec.value}</dd></div>)}</dl>
        <div className="mt-auto pt-3">
          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0"><p className="text-[14.5px] font-[650] tracking-[-.03em]">{formatMad(price, locale)}</p>
              <p className="mt-0.5 text-[13px] text-subtle">{t(primaryIsUsed ? "catalog.usedOnly" : "catalog.newOnly")}{showBoth && otherPrice !== null ? " · " + formatMad(otherPrice, locale) + " " + t(primaryIsUsed ? "catalog.newOnly" : "catalog.usedOnly") : ""}</p></div>
            <div className="flex shrink-0 gap-1">
              <Link href={"/catalog/" + product.slug} className="btn btn-ghost btn-sm !min-h-10 !px-2 !text-[13px]" aria-label={t("catalog.details")+" "+product.name}><ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link>
              <button type="button" onClick={onAdd} aria-label={t("catalog.add")+" "+product.name+" · "+t("builder.condition."+primary)} className="btn btn-primary btn-sm !min-h-10 !px-2.5 !text-[13px]"><Plus className="h-3 w-3" />{t("catalog.add")}</button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}