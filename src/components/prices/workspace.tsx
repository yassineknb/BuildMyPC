"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, Database, LineChart, Search, ShieldAlert } from "lucide-react";
import { getProductsByCategory } from "@/lib/catalog";
import { CATEGORY_IDS } from "@/lib/types";
import { useI18n, formatMad } from "@/lib/i18n";
import { CategoryIcon } from "@/components/category-icon";
import { ProductPriceHistory } from "@/components/catalog/price-history";
import { DemoBadge, InfoNote } from "@/components/ui";
import type { CategoryId } from "@/lib/types";

export function PricesWorkspace() {
  const { t, locale, nf } = useI18n();
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const all = useMemo(() => CATEGORY_IDS.flatMap((id) => getProductsByCategory(id)).filter((product) => product.price.history.length > 1), []);
  const products = useMemo(() => all.filter((product) => (category === "all" || product.category === category) && (!query.trim() || (product.name + " " + product.brand).toLowerCase().includes(query.trim().toLowerCase()))), [all, category, query]);
  const first = all.map((product) => product.price.history[0]?.date).filter(Boolean).sort()[0] ?? "—";
  const last = all.map((product) => product.price.history[product.price.history.length - 1]?.date).filter(Boolean).sort().slice(-1)[0] ?? "—";
  const lastChecked = all.map((product) => product.price.lastChecked).sort().slice(-1)[0] ?? "—";
  const confidence = (["low", "medium", "high"] as const).find((level) => all.some((product) => product.price.confidence === level)) ?? "low";

  return (
    <div className="container-page py-8">
      <div className="mb-6 max-w-[78ch]"><p className="eyebrow mb-2 flex items-center gap-2"><BarChart3 className="h-3 w-3 text-[var(--primary-text)]" />{t("prices.eyebrow")}</p><h1 className="text-[clamp(28px,4.4vw,48px)] font-[650] tracking-[-.05em]">{t("prices.title")}</h1><p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t("prices.subtitle")}</p><div className="mt-3"><DemoBadge compact /></div></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("prices.stat.refs")}</p><p className="mt-1 text-[23px] font-[650] tabular-nums">{nf(all.length)}</p><p className="mt-1 text-[8.5px] text-subtle">{t("prices.demo")}</p></div>
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("prices.stat.window")}</p><p className="mt-1 text-[15px] font-[640] tabular-nums">{first.slice(0, 7)} → {last.slice(0, 7)}</p><p className="mt-1 text-[8.5px] text-subtle">{t("prices.trust")}</p></div>
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("prices.stat.updated")}</p><p className="mt-1 text-[15px] font-[640]">{lastChecked}</p><p className="mt-1 text-[8.5px] text-subtle">{t("common.demoBadge")}</p></div>
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("prices.stat.confidence")}</p><p className="mt-1 text-[15px] font-[640]">{t("common.confidence." + confidence)}</p><p className="mt-1 text-[8.5px] text-subtle">{t("prices.confidenceNote")}</p></div>
      </div>

      <section className="card mt-4 !p-4"><div className="grid gap-2 sm:grid-cols-[1fr_240px]"><label><span className="label">{t("prices.search")}</span><div className="relative"><Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("prices.search")} className="input !ps-8 !text-[11px]" /></div></label><label><span className="label">{t("prices.category")}</span><select value={category} onChange={(event) => setCategory(event.target.value as CategoryId | "all")} className="select !text-[11px]"><option value="all">{t("common.all")}</option>{CATEGORY_IDS.map((id) => <option key={id} value={id}>{t("category." + id)}</option>)}</select></label></div></section>

      {products.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-16 text-center"><LineChart className="mx-auto h-6 w-6 text-subtle" /><p className="mt-3 text-[14px] font-medium">{t("prices.none")}</p><p className="mx-auto mt-1.5 max-w-[50ch] text-[11px] leading-relaxed text-muted">{t("prices.noneBody")}</p></div> : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => { const series = product.price.history; const firstPrice = series[0]?.newPrice ?? 0; const lastPrice = series[series.length - 1]?.newPrice ?? 0; const trend = firstPrice > 0 ? Math.round(((lastPrice - firstPrice) / firstPrice) * 100) : 0; return <div key={product.id} className="min-w-0"><div className="mb-2 flex items-start justify-between gap-2"><div className="flex min-w-0 items-start gap-2"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-[var(--surface)]" style={{ color: product.color }}><CategoryIcon category={product.category} className="h-3.5 w-3.5" /></span><div className="min-w-0"><Link href={"/catalog/" + product.slug} className="flex min-h-6 items-center truncate text-[11px] font-[630] hover:text-[var(--primary-text)]">{product.name}</Link><p className="truncate text-[8.5px] text-subtle">{product.brand} · {t("category." + product.category)}</p></div></div><span className={"badge !text-[8px] " + (trend > 0 ? "badge-danger" : trend < 0 ? "badge-success" : "badge-muted")}>{trend > 0 ? "+" : ""}{nf(trend)}%</span></div><ProductPriceHistory product={product} /><Link href={"/catalog/" + product.slug} className="mt-2 flex min-h-6 items-center justify-end gap-1 text-[9px] font-medium text-muted hover:text-foreground">{t("prices.view")}<ArrowRight className="h-3 w-3 rtl:rotate-180" /></Link></div>; })}
        </div>
      )}

      <InfoNote tone="warning" className="mt-5"><ShieldAlert className="me-1.5 inline h-3.5 w-3.5" />{t("prices.trustBody")}</InfoNote>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><p className="flex items-center gap-1.5 text-[9px] text-subtle"><Database className="h-3 w-3" />{t("prices.demo")}</p><Link href="/methodology" className="btn btn-secondary btn-sm">{t("prices.method")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div>
    </div>
  );
}