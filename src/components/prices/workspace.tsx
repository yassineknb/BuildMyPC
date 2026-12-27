"use client";
import {useLive} from "@/lib/live-prices";import {MarketCard} from "../market-card";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { getProductsByCategory } from "@/lib/catalog";
import { CATEGORY_IDS } from "@/lib/types";
import { useI18n } from "@/lib/i18n";
import { WatchNotices } from "@/components/catalog/price-history";
import type { CategoryId } from "@/lib/types";

export function PricesWorkspace() {
  const { t, locale, nf } = useI18n();
  const live=useLive();const [cond,setCond]=useState<"all"|"new"|"used">("all");const used=live.rows.filter(r=>Object.values(live.offers).some(items=>items.some(o=>o.url===r.url&&o.condition==="used"))).length;
 const copy = {
  en:["Checking shops","Check complete","Couldn’t connect. Retrying shortly.","Listings processed","Prices checked in the last 20 minutes","Saved prices are estimates. Confirm the price and stock with the seller."],
  fr:["Vérification des boutiques","Vérification terminée","Connexion impossible. Nouvel essai dans un instant.","Offres traitées","Prix vérifiés ces 20 dernières minutes","Les prix enregistrés sont indicatifs. Confirmez le prix et le stock auprès du vendeur."],
  ar:["جارٍ فحص المتاجر","اكتمل الفحص","تعذّر الاتصال. سنحاول مجدداً بعد قليل.","العروض المعالجة","الأسعار المتحقق منها خلال آخر 20 دقيقة","الأسعار المحفوظة تقديرية. تحقق من السعر والتوفر لدى البائع."]
 }[locale];
 const [category, setCategory] = useState<CategoryId | "all">("all");
  const [available,stock]=useState(false);const [query, setQuery] = useState("");
  const all = useMemo(() => CATEGORY_IDS.flatMap((id) => getProductsByCategory(id)), []);
  const products = useMemo(() => all.filter((product) => live.offers[product.id].some(o=>(cond==="all"||o.condition===cond)&&(!available||o.stock==="InStock"))&& (category === "all" || product.category === category) && (!query.trim() || (product.name + " " + product.brand).toLowerCase().includes(query.trim().toLowerCase()))), [all, category, query,available,cond,live]);
 return <div className="container-page py-8">
 <h1 className="text-4xl">{t("nav.prices")}</h1>
 <Link className="watch-link" href="/partners">{{en:"Own a shop? List your products",fr:"Vendeur ? Proposez vos produits",ar:"صاحب متجر؟ اعرض منتجاتك"}[locale]} →</Link>
 <WatchNotices list />
 <section className="card mt-4 !p-4"><div className="mb-4 text-sm leading-relaxed">
   <strong role="status">{copy[live.offline?2:live.running?0:1]}</strong>
   {live.total>0 && <><div>{copy[3]} · <bdi>{nf(live.done)}/{nf(live.total)}</bdi></div>
     <progress className="w-full accent-[var(--primary)]" aria-label={copy[3]} value={live.done} max={live.total} /></>}
   <p>{copy[4]} · <bdi>{nf(live.rows.length)}</bdi> ({t("builder.condition.new")} {nf(live.rows.length-used)} · {t("builder.condition.used")} {nf(used)})</p>
   {live.rows.length<live.total && <p className="text-muted">{copy[5]}</p>}
 </div><div className="flex gap-2 mb-4">{(["all","new","used"] as const).map(c=><button className={"btn "+(cond===c?"btn-primary":"btn-secondary")} aria-pressed={cond===c} onClick={()=>setCond(c)} key={c}>{t(c==="all"?"common.all":"builder.condition."+c)}</button>)}</div><div className="grid gap-2 sm:grid-cols-[1fr_240px]"><label><span className="label">{t("prices.search")}</span><div className="relative"><Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("prices.search")} className="input !ps-8 !text-[15px]" /></div></label><label><span className="label">{t("prices.category")}</span><select value={category} onChange={(event) => setCategory(event.target.value as CategoryId | "all")} className="select !text-[15px]"><option value="all">{t("common.all")}</option>{CATEGORY_IDS.map((id) => <option key={id} value={id}>{t("category." + id)}</option>)}</select></label></div><label className="mt-3 flex gap-2"><input type="checkbox" checked={available} onChange={e=>stock(e.target.checked)}/>{{en:"Only parts with an in-stock offer",fr:"Pièces disponibles uniquement",ar:"القطع المتوفرة فقط"}[locale]} ({products.length})</label></section>


 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
 {products.map(p=><article key={p.id} className="card"><Link href={"/catalog/"+p.slug}><b>{p.name}</b></Link><MarketCard product={p} condition={cond==="all"?undefined:cond} onlyStock={available} full/><Link className="watch-link" href={"/catalog/"+p.slug+"#history"}>{{en:"Price history & alerts",fr:"Historique et alertes",ar:"سجل الأسعار والتنبيهات"}[locale]} →</Link></article>)}
 {!products.length&&<p>{t("prices.none")}</p>}
 </div></div>
}
