"use client";
import {campaigns} from "@/lib/campaigns";
import {Sponsor} from "./commerce/sponsor";
import {OfferLink} from "./commerce/offer-link";
import { useI18n,formatMad } from "@/lib/i18n";
import { useLive } from "@/lib/live-prices";
import { checked } from "@/lib/market";
import type {Product} from "@/lib/types";
import Link from "next/link";

const strings={
 fr:["En stock","Sur commande","À confirmer","Rupture","Import","Vérifier le stock","Prix local"],
 en:["In stock","On order","Unconfirmed","Sold out","Import","Check stock","Local price"],
 ar:["متوفر","حسب الطلب","غير مؤكد","نفد","استيراد","تحقق من المخزون","سعر محلي"]
};
export function MarketCard({product,condition,full=false,override=false,onlyStock=false}:{product:Product;condition?:"new"|"used";full?:boolean;onlyStock?:boolean;override?:boolean}){
 const {locale,t}=useI18n();
 const s=strings[locale];
 const listings=useLive(state=>state.offers[product.id]);
 const offers=listings.filter(o=>(!onlyStock||o.stock==="InStock")&&(!condition||o.condition===condition));
 return <div className={"shop-data"+(full?" expanded":"")}>
 <Link href={"/catalog/"+product.slug} className="shop-photo"><img loading="lazy" src={"/parts/"+product.id+".webp"} alt={product.name}/></Link>
 {override&&<strong>{s[6]}</strong>}
 {(full?offers:offers.filter((o,i)=>offers.findIndex(x=>x.condition===o.condition)===i)).map(o=>{
 const host=new URL(o.url).hostname.replace(/^www\./,"");
 return <OfferLink url={o.url} key={o.url} target="_blank" rel="noopener noreferrer" title={o.title} className="seller">
 {full&&<span className="basis-full">{o.title}</span>}
 <span>{t("builder.condition."+o.condition)} · {host} ↗</span>
 <span data-stock={o.stock}>{host.includes("desertcart")?s[4]+" · ":""}{s[["InStock","Order","Unknown","OutOfStock"].indexOf(o.stock)]}</span>
 <small title={o.liveAt??o.checkedOn??checked}>{o.liveAt?<><span className="text-emerald-500">● </span>{{en:"Checked",fr:"Vérifié",ar:"تم التحقق"}[locale]} {new Date(o.liveAt).toLocaleTimeString(locale,{hour:"2-digit",minute:"2-digit"})}</>:<>{{en:"Saved",fr:"Enregistré",ar:"محفوظ"}[locale]} · {o.checkedOn??checked}</>}</small>{full&&<b>{formatMad(o.price,locale)}</b>}
 </OfferLink>})}
 {full&&<p>{s[5]}</p>}
 {full&&campaigns.length>0&&<Sponsor product={product.id}/>}
 </div>
}
