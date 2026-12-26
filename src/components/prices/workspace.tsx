"use client";
import {useLive} from "@/lib/live-prices";import {market} from "@/lib/market";import {MarketCard} from "../market-card";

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
  const live=useLive();const [cond,setCond]=useState<"all"|"new"|"used">("all");const used=live.rows.filter(r=>Object.values(market).some(items=>items.some(o=>o.url===r.url&&o.condition==="used"))).length;
 const [category, setCategory] = useState<CategoryId | "all">("all");
  const [available,stock]=useState(false);const [query, setQuery] = useState("");
  const all = useMemo(() => CATEGORY_IDS.flatMap((id) => getProductsByCategory(id)), []);
  const products = useMemo(() => all.filter((product) => market[product.id].some(o=>(cond==="all"||o.condition===cond)&&(!available||o.stock==="InStock"))&& (category === "all" || product.category === category) && (!query.trim() || (product.name + " " + product.brand).toLowerCase().includes(query.trim().toLowerCase()))), [all, category, query,available,cond,live]);
 return <div className="container-page py-8">
 <h1 className="text-4xl">{t("nav.prices")}</h1><p className="mt-3 text-muted">{t("common.estimatedNote")}</p>
 <section className="card mt-4 !p-4"><p className="mb-2">{live.running?{en:"Checking stores…",ar:"جارٍ التحقق…",fr:"Vérification en cours…"}[locale]:live.total?{en:"Offers refreshed",fr:"Offres actualisées",ar:"العروض المحدثة"}[locale]:{en:"Offline · saved prices",fr:"Hors ligne · prix enregistrés",ar:"دون اتصال · أسعار محفوظة"}[locale]} {live.total>0&&<><bdi>{live.rows.length}/{live.total}</bdi> · {t("builder.condition.new")} {live.rows.length-used} · {t("builder.condition.used")} {used}</>}</p><div className="flex gap-2 mb-4">{(["all","new","used"] as const).map(c=><button className={"btn "+(cond===c?"btn-primary":"btn-secondary")} aria-pressed={cond===c} onClick={()=>setCond(c)} key={c}>{t(c==="all"?"common.all":"builder.condition."+c)}</button>)}</div><div className="grid gap-2 sm:grid-cols-[1fr_240px]"><label><span className="label">{t("prices.search")}</span><div className="relative"><Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("prices.search")} className="input !ps-8 !text-[11px]" /></div></label><label><span className="label">{t("prices.category")}</span><select value={category} onChange={(event) => setCategory(event.target.value as CategoryId | "all")} className="select !text-[11px]"><option value="all">{t("common.all")}</option>{CATEGORY_IDS.map((id) => <option key={id} value={id}>{t("category." + id)}</option>)}</select></label></div><label className="mt-3 flex gap-2"><input type="checkbox" checked={available} onChange={e=>stock(e.target.checked)}/>{{en:"Only parts with an in-stock offer",fr:"Pièces disponibles uniquement",ar:"القطع المتوفرة فقط"}[locale]} ({products.length})</label></section>


 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
 {products.map(p=><article key={p.id} className="card"><Link href={"/catalog/"+p.slug}><b>{p.name}</b></Link><MarketCard product={p} condition={cond==="all"?undefined:cond} onlyStock={available} full/></article>)}
 {!products.length&&<p>{t("prices.none")}</p>}
 </div></div>
}
