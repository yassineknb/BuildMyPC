"use client";
import {matchesPart} from "@/lib/search-parts";
import {MarketCard} from "../market-card";

import { useLive } from "@/lib/live-prices";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Filter, PackageCheck, Search, ShieldAlert, Recycle, Wallet } from "lucide-react";
import { CORE_CATEGORIES, OPTIONAL_CATEGORIES, getProductsByCategory } from "@/lib/catalog";
import { useI18n, formatMad } from "@/lib/i18n";
import { effectivePrice } from "@/lib/pricing";
import { CategoryIcon } from "@/components/category-icon";
import { DemoBadge, InfoNote } from "@/components/ui";
import type { CategoryId } from "@/lib/types";

const ALL: CategoryId[] = [...CORE_CATEGORIES, ...OPTIONAL_CATEGORIES];
type Sort = "savings" | "price" | "name";

import {useMounted} from "@/lib/use-mounted";
export function UsedWorkspace(){
 return useMounted()?<UsedOffers/>:<div className="container-page skeleton h-60" aria-busy="true"/>;
}
function UsedOffers() {
  const { t, locale, nf } = useI18n();
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("savings");

  const liveRows = useLive(state => state.rows);
  const products = useMemo(() => {
    const pool = ALL.flatMap((id) => getProductsByCategory(id)).filter((product) => product.price.usedRange);
    const filtered = pool.filter((product) => (category === "all" || product.category === category) && (!query.trim() || matchesPart(product.name+" "+product.brand,query)));
    return filtered.sort((a, b) => {
      const saving = (product: typeof a) => { const used = product.price.usedRange; const fresh = product.price.newPrice; return used && fresh ? (fresh - (used[0] + used[1]) / 2) / fresh : 0; };
      if (sort === "savings") return saving(b) - saving(a);
      if (sort === "price") return (a.price.usedRange?.[0] ?? 0) - (b.price.usedRange?.[0] ?? 0);
      return a.name.localeCompare(b.name, locale);
    });
  }, [category, query, sort, locale, liveRows]);

  const avgSaving = useMemo(() => { const values = products.map((product) => { const used = product.price.usedRange; const fresh = product.price.newPrice; return used && fresh ? Math.round(((fresh - (used[0] + used[1]) / 2) / fresh) * 100) : 0; }).filter((value) => value > 0); return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0; }, [products]);

  return (
    <div className="container-page py-8">
      <div className="mb-6 max-w-[78ch]"><p className="eyebrow mb-2 flex items-center gap-2"><Recycle className="h-3 w-3 text-[var(--warning)]" />{t("used.eyebrow")}</p><h1 className="text-[clamp(28px,4.4vw,48px)] font-[650] tracking-[-.05em]">{t("used.title")}</h1><p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t("used.subtitle")}</p></div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="card !p-4"><p className="eyebrow !text-[13px]">{t("used.eyebrow")}</p><p className="mt-1 text-[24px] font-[660] tracking-[-.04em] tabular-nums">{nf(products.length)}</p><p className="mt-1 text-[8.5px] text-subtle">{t("used.referenceCount", { count: nf(products.length) })}</p></div>
        <div className="card !p-4"><p className="eyebrow !text-[13px]">{t("used.save")}</p><p className="mt-1 text-[24px] font-[660] tracking-[-.04em] tabular-nums text-[var(--warning)]">{avgSaving}%</p><p className="mt-1 text-[8.5px] text-subtle">{t("used.avgSave", { percent: nf(avgSaving) })}</p></div>
        <div className="card !p-4"><p className="eyebrow !text-[13px]">{t("used.range")}</p><p className="mt-1 text-[15px] font-[640] tracking-[-.02em]">{t("used.demo")}</p><div className="mt-2"><DemoBadge compact /></div></div>
      </div>

      <section className="card mt-4 !p-4">
        <div className="grid gap-2 lg:grid-cols-[1fr_220px_170px]">
          <label><span className="label">{t("used.search")}</span><div className="relative"><Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("used.search")} className="input !ps-8 !text-[15px]" /></div></label>
          <label><span className="label">{t("used.filterCategory")}</span><div className="relative"><Filter className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" /><select value={category} onChange={(event) => setCategory(event.target.value as CategoryId | "all")} className="select !ps-8 !text-[15px]"><option value="all">{t("common.all")}</option>{ALL.map((id) => <option key={id} value={id}>{t("category." + id)}</option>)}</select></div></label>
          <label><span className="label">{t("used.sort")}</span><select value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="select !text-[15px]"><option value="savings">{t("used.sort.savings")}</option><option value="price">{t("used.sort.price")}</option><option value="name">{t("used.sort.name")}</option></select></label>
        </div>
      </section>

      {products.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-16 text-center"><Filter className="mx-auto h-6 w-6 text-subtle" /><p className="mt-3 text-[14px] font-medium">{t("used.empty")}</p><p className="mx-auto mt-1.5 max-w-[50ch] text-[11px] leading-relaxed text-muted">{t("used.emptyBody")}</p><button type="button" onClick={() => { setCategory("all"); setQuery(""); setSort("savings"); }} className="btn btn-secondary btn-sm mt-4">{t("used.reset")}</button></div> : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const used = product.price.usedRange; const fresh = product.price.newPrice;
            const savingPercent = used && fresh ? Math.round(((fresh - (used[0] + used[1]) / 2) / fresh) * 100) : 0;
            const low = effectivePrice(product, "used", {});
            return (
              <article key={product.id} className="card card-interactive flex flex-col !p-4">
                <div className="flex items-start justify-between gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-[var(--elevated)]" style={{ color: product.color }}><CategoryIcon category={product.category} className="h-4 w-4" /></span><span className="badge badge-warning !text-[13px]">{t("common.demoBadge")}</span></div>
                <p className="mt-3 text-[9px] uppercase tracking-wider text-subtle">{product.brand} · {t("category." + product.category)}</p>
                <h2 className="mt-1 text-[12.5px] font-[630] leading-snug tracking-[-.02em]"><Link href={"/catalog/"+product.slug}>{product.name} ↗</Link></h2><MarketCard product={product} full condition="used"/>
                <div className="mt-auto flex items-end justify-between gap-2 pt-5"><div><p className="text-[8.5px] uppercase tracking-wider text-subtle">{t("used.range")}</p><p className="mt-0.5 text-[16px] font-[650] tabular-nums text-[var(--warning)]">{used ? formatMad(used[0], locale) + (used[0]===used[1]?"":" – " + formatMad(used[1], locale)) : "—"}</p><p className="mt-0.5 text-[8.5px] text-subtle">{t("used.rangeNew")} : {fresh !== null ? formatMad(fresh, locale) : "—"}</p></div><div className="text-end"><p className="text-[8px] text-subtle">{t("used.vsNew")}</p><p className="text-[14px] font-[650] " style={{color:savingPercent>0?"var(--success)":"var(--text)"}}>{fresh === null ? "—" : <>{savingPercent>0?"−":savingPercent<0?"+":""}{Math.abs(savingPercent)}%</>}</p><p className="text-[8px] text-subtle">{low !== null ? formatMad(low, locale) : "—"}</p></div></div>
                <div className="mt-3 flex items-center justify-between border-t border-line pt-2 text-[9px] text-subtle"><span className="flex items-center gap-1"><BadgeCheck className="h-3 w-3" />{t("common.confidence." + product.price.confidence)}</span><span className="flex items-center gap-1">{t("catalog.view")}<ArrowRight className="h-3 w-3 rtl:rotate-180" /></span></div>
              </article>);})}
        </div>
      )}

      <InfoNote tone="warning" className="mt-5"><ShieldAlert className="me-1.5 inline h-3.5 w-3.5" />{t("used.howBody")}</InfoNote>

      <section className="mt-8 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <div className="card !p-5"><p className="eyebrow !text-[13px]">{t("used.checklist")}</p><ul className="mt-3 space-y-2.5">{[1, 2, 3, 4, 5].map((n) => <li key={n} className="flex items-start gap-2.5"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[color-mix(in_srgb,var(--warning)_30%,transparent)] bg-[var(--warning-soft)] text-[9px] font-semibold text-[var(--warning)]">{n}</span><span className="text-[10.5px] leading-relaxed text-muted">{t("used.check" + n)}</span></li>)}</ul></div>
        <div className="card !p-5"><PackageCheck className="h-5 w-5 text-[var(--secondary)]" /><h2 className="mt-3 text-[15px] font-[640] tracking-[-.03em]">{t("used.how")}</h2><p className="mt-2 text-[11px] leading-relaxed text-muted">{t("used.howBody")}</p><div className="mt-4 flex flex-wrap gap-2"><Link href="/methodology" className="btn btn-secondary btn-sm">{t("common.methodology")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link><Link href="/builder?mode=used" className="btn btn-ghost btn-sm"><Wallet className="h-3.5 w-3.5" />{t("home.modes.used.cta")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div></div>
      </section>
    </div>
  );
}
