"use client";
import {MarketCard} from "../market-card";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Plus, ShieldAlert, ShoppingCart, Star } from "lucide-react";
import { analyzeCompatibility } from "@/lib/compatibility";
import type { Parts } from "@/lib/compatibility";
import { useI18n, formatMad } from "@/lib/i18n";
import { effectivePrice, resolveParts } from "@/lib/pricing";
import { preferredCondition, resolveAvailableCondition } from "@/lib/conditions";
import { useBuildStore } from "@/lib/store";
import { CategoryIcon } from "@/components/category-icon";
import { CompatibilityPanel } from "@/components/compatibility-panel";
import { InfoNote } from "@/components/ui";
import { getProductsByCategory } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import {Benchmarks} from "../builder/benchmarks";
import {useLive} from "@/lib/live-prices";
import {listingPrices} from "@/lib/market";
import { ProductPriceHistory } from "./price-history";
import { ProductInformation } from "./specs-panel";

export function ProductDetail({ product: initial }: { product: Product }) {
  const offers=useLive(s=>s.offers[initial.id]);
  const product=useMemo(()=>({...initial,price:listingPrices(initial.id,offers)}),[initial,offers]);
  const { t, locale } = useI18n();
  const components = useBuildStore((state) => state.current.components);
  const mode = useBuildStore((state) => state.current.mode);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const setComponent = useBuildStore((state) => state.setComponent);
  const [toast, setToast] = useState<string | null>(null);
  const newPrice = effectivePrice(product, "new", overrides);
  const usedPrice = effectivePrice(product, "used", overrides);
  const addCondition = resolveAvailableCondition(product, preferredCondition(product.category, mode), overrides);
  const parts = useMemo(() => ({ ...resolveParts(components), [product.category]: product } as Parts), [components, product]);
  const related = getProductsByCategory(product.category).filter((item) => item.id !== product.id).slice(0, 3);
  const add = () => {
    if (!addCondition) return;
    setComponent(product.category, product.id, addCondition);
    setToast(t("product.addedAs", { name: product.name, condition: t("builder.condition." + addCondition) }));
    window.setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="container-page py-6 lg:py-8">
      <div className="mb-4 flex items-center gap-2 text-[10px] text-subtle"><Link href="/catalog" className="flex items-center gap-1 hover:text-foreground"><ArrowLeft className="h-3 w-3 rtl:rotate-180" />{t("product.breadcrumb")}</Link><span>/</span><Link href={"/catalog?category=" + product.category} className="hover:text-foreground">{t("category." + product.category)}</Link></div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-4">
          <section className="card !p-5">
            <MarketCard product={product} full override={!!overrides[product.id]}/>
<div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 gap-3"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-[var(--elevated)]" style={{ color: product.color }}><CategoryIcon category={product.category} className="h-5 w-5" /></span><div className="min-w-0"><p className="text-[9px] uppercase tracking-wider text-subtle">{product.brand} · {product.generation} · {t("category." + product.category)}</p><h1 className="mt-1.5 text-[clamp(22px,3vw,32px)] font-[650] leading-tight tracking-[-.045em]">{product.name}</h1><p className="mt-2 max-w-[62ch] text-[11.5px] leading-relaxed text-muted">{product.tagline}</p></div></div>
              <div className="flex flex-col items-end gap-1"><span className="text-[9px] text-subtle">{product.releaseYear}</span></div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2"><button type="button" onClick={add} disabled={!addCondition} className="btn btn-primary btn-sm"><Plus className="h-3.5 w-3.5" />{t("product.add")}{addCondition ? " · " + t("builder.condition." + addCondition) : ""}</button><Link href={"/compare?category=" + product.category + "&ids=" + product.id} className="btn btn-secondary btn-sm"><Star className="h-3.5 w-3.5" />{t("product.compare")}</Link><Link href="/builder" className="btn btn-ghost btn-sm"><ShoppingCart className="h-3.5 w-3.5" />{t("builder.viewSummary")}</Link></div>
          </section>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("product.newPrice")}</p><p className="mt-1.5 text-[24px] font-[660] tracking-[-.04em]">{newPrice !== null ? formatMad(newPrice, locale) : t("common.priceUnavailable")}</p>{product.price.newRange && <p className="mt-1 text-[10px] text-subtle">{formatMad(product.price.newRange[0], locale)} – {formatMad(product.price.newRange[1], locale)}</p>}<p className="mt-2 text-[8.5px] text-subtle">{t("product.checked", { date: product.price.lastChecked })}</p></div>
            <div className="card !p-4">{product.price.usedRange ? <><p className="eyebrow !text-[8.5px]">{t("product.usedPrice")}</p><p className="mt-1.5 text-[24px] font-[660] tracking-[-.04em] text-[var(--warning)]">{usedPrice !== null ? formatMad(usedPrice, locale) : t("common.priceUnavailable")}</p><p className="mt-1 text-[10px] text-subtle">{formatMad(product.price.usedRange[0], locale)} – {formatMad(product.price.usedRange[1], locale)}</p><p className="mt-2 text-[8.5px] leading-relaxed text-subtle">{t("product.usedCaveat")}</p></> : <><p className="eyebrow !text-[8.5px]">{t("product.usedPrice")}</p><p className="mt-2 text-[11px] leading-relaxed text-muted">{t("product.noUsed")}</p></>}</div>
          </div>

          <ProductInformation product={product} />
          <Benchmarks id={product.id}/>
          <ProductPriceHistory product={product} />
          <InfoNote tone="warning"><ShieldAlert className="me-1.5 inline h-3.5 w-3.5" />{t("product.noSeller")}</InfoNote>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20">
          <CompatibilityPanel parts={parts} compact />
          <div className="card !p-4"><p className="text-[11px] font-[620]">{t("product.availability")}</p><div className="mt-2 space-y-1.5 text-[10px] text-muted"><p className="flex justify-between gap-2"><span>{t("product.source")}</span><span className="font-medium">{product.price.sourceId}</span></p>{product.warrantyMonths && <p className="flex justify-between gap-2"><span>{t("product.warranty", { months: product.warrantyMonths })}</span></p>}<p className="flex justify-between gap-2"><span>{t("product.power", { tdp: product.power.tdp })}</span></p></div><p className="mt-2 border-t border-line pt-2 text-[8.5px] leading-relaxed text-subtle">{t("common.estimatedNote")}</p></div>
          <div className="card !p-4"><h2 className="text-[11.5px] font-[620]">{t("product.related")}</h2><div className="mt-2 space-y-1.5">{related.map((item) => <Link key={item.id} href={"/catalog/" + item.slug} className="flex items-center justify-between gap-2 rounded-lg border border-line bg-[var(--elevated)]/40 px-2.5 py-2 hover:border-[var(--border-strong)]"><span className="truncate text-[10px] font-medium">{item.name}</span><ArrowRight className="h-3 w-3 shrink-0 text-subtle rtl:rotate-180" /></Link>)}</div></div>
        </aside>
      </div>
      {toast && <div role="status" className="fixed bottom-24 end-4 z-[90] rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-[11.5px] shadow-2xl xl:bottom-6">{toast}</div>}
    </div>
  );
}