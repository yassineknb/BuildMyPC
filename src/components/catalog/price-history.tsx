"use client";
import {OfferLink} from "../commerce/offer-link";
import { useEffect, useState } from "react";
import Link from "next/link";
import { create } from "zustand";
import { useI18n, formatMad } from "@/lib/i18n";
import { useLive } from "@/lib/live-prices";
import { getProduct } from "@/lib/catalog";
import { lastChecks, type Offer } from "@/lib/market";
import {verifiedDrop} from "@/lib/morocco";
import { recordChecks, targetOffer, type Watch, type History } from "@/lib/price-watch";
import type { Product } from "@/lib/types";

const key="buildmypc.price-watch.v1";
const back={en:"Notify me when in stock",fr:"Me prévenir du retour en stock",ar:"نبّهني عند التوفر"};
const stockLabel={en:"Stock alert",fr:"Alerte de stock",ar:"تنبيه التوفر"};
const useWatch=create<{history:History; watches:Watch[]; unavailable:boolean}>(()=>({history:recordChecks({},lastChecks),watches:[],unavailable:false}));
function save(change:{history?:History;watches?:Watch[]}){
  useWatch.setState(change);
  const {history,watches}=useWatch.getState();
  try{localStorage.setItem(key,JSON.stringify({history,watches}))}
  catch{useWatch.setState({unavailable:true})}
}
const labels={
 en:["Price history & alerts","Seller","Last daily prices in MAD","Alert me at or below (MAD)","Set alert","Remove alert","Checked while this site is open in this browser. Only confirmed in-stock offers trigger alerts.","Target reached","Price alerts","Storage unavailable. Changes last until reload.","Waiting for a verified price.","Target","View history & set a price alert","One check so far. Return another day to compare prices."],
 fr:["Historique et alertes","Vendeur","Derniers prix par jour en MAD","Alerte à ce prix ou moins (MAD)","Créer une alerte","Supprimer l’alerte","Vérification dans ce navigateur quand le site est ouvert. Seules les offres confirmées en stock déclenchent une alerte.","Prix atteint","Alertes de prix","Stockage indisponible. Modifications perdues au rechargement.","En attente d’un prix vérifié.","Objectif","Historique et alerte de prix","Un seul relevé pour le moment. Revenez un autre jour pour comparer."],
 ar:["سجل الأسعار والتنبيهات","البائع","آخر سعر يومي بالدرهم","نبهني عند بلوغ هذا السعر أو أقل بالدرهم","تفعيل التنبيه","حذف التنبيه","يتم التحقق عند فتح الموقع على هذا المتصفح. تصلك التنبيهات للعروض المؤكدة المتوفرة فقط.","تحقق السعر المطلوب","تنبيهات الأسعار","التخزين غير متاح. ستفقد التغييرات عند إعادة التحميل.","بانتظار سعر مؤكد.","السعر المطلوب","عرض السجل وتحديد تنبيه","يوجد سعر واحد فقط حالياً. عد في يوم آخر للمقارنة."]
};
export function WatchNotices({list=false}:{list?:boolean}){
 const {locale,t}=useI18n(), l=labels[locale];
 const watches=useWatch(s=>s.watches),live=useLive();
 useEffect(()=>{
  if(list)return;
  try{
   const data=JSON.parse(localStorage.getItem(key)??"{}");
   const watches:Watch[]=Array.isArray(data.watches)?data.watches.filter((w:Watch)=>w&&getProduct(w.id)&&["new","used"].includes(w.condition)&&Number.isFinite(w.target)&&w.target>0):[];
   const history:History={};
   for(const {url} of Object.values(live.offers).flat()){
    const a=data.history?.[url];
    if(Array.isArray(a))history[url]=a.filter(p=>p&&typeof p.at==="string"&&Number.isFinite(Date.parse(p.at))&&Number.isFinite(p.price)).slice(-30);
   }
   useWatch.setState({watches,history:recordChecks(history,lastChecks)});
  }catch{useWatch.setState({unavailable:true})}
 },[list]);
 useEffect(()=>{if(!list&&live.rows.length)save({history:recordChecks(useWatch.getState().history,live.rows)})},[live.rows,list]);
 const alerts=watches.map(w=>({w,hit:targetOffer(w,live.offers[w.id]??[],Date.now())})).filter(x=>list||x.hit);
 if(!alerts.length)return null;
 return <section className="container-page watch-notices" aria-live="polite"><strong>{l[list?8:7]}</strong>
 {alerts.map(({w,hit})=><div key={w.id+w.condition}>
   <Link href={"/catalog/"+getProduct(w.id)!.slug+"#history"}>{getProduct(w.id)!.name} · {t("builder.condition."+w.condition)} · {w.stockOnly?stockLabel[locale]:l[11]+" "+formatMad(w.target,locale)}</Link>
   {hit&&<OfferLink url={hit.url} target="_blank" rel="noopener noreferrer">{formatMad(hit.price,locale)} ↗</OfferLink>}
   {list&&<button className="btn btn-secondary" onClick={()=>save({watches:watches.filter(v=>v!==w)})}>{l[5]}</button>}
 </div>)}</section>
}
export function ProductPriceHistory({product}:{product:Product}){
 const {locale,t}=useI18n(),l=labels[locale];
 const offers=useLive(s=>s.offers[product.id]);
 const {history,watches,unavailable}=useWatch();
 const [url,select]=useState(offers[0].url);
 const offer=offers.find(o=>o.url===url)??offers[0];
 const condition:Offer["condition"]=offer.condition;
 const points=history[offer.url]??[];
 const watch=watches.find(w=>w.id===product.id&&w.condition===condition);
 const others=watches.filter(w=>w!==watch);
 const drop=verifiedDrop(offer,points);
 return <section id="history" className="card watch-panel">
 <h2>{l[0]}</h2>
 {offer.liveAt&&<p>{{en:"Last check",fr:"Dernière vérification",ar:"آخر تحقق"}[locale]} · {new Date(offer.liveAt).toLocaleString(locale,{timeZone:"Africa/Casablanca"})}</p>}
 {drop&&<p>{{en:"Price down since",fr:"Baisse depuis le",ar:"انخفاض السعر منذ"}[locale]} {drop.at.slice(0,10)} · {formatMad(drop.before,locale)} → {formatMad(offer.price,locale)}</p>}
 <label>{l[1]}<select className="input" value={offer.url} onChange={e=>select(e.target.value)}>
 {offers.map(o=><option key={o.url} value={o.url}>{t("builder.condition."+o.condition)} · {new URL(o.url).hostname} · {o.title}</option>)}</select></label>
 <details open={points.length<=4}><summary>{l[2]} ({points.length})</summary>
 {points.slice().reverse().map(p=><div className="watch-point" key={p.at}><time dateTime={p.at}>{p.at.slice(0,10)}</time><strong>{formatMad(p.price,locale)}</strong></div>)}</details>
 {points.length<2&&<p>{l[points.length?13:10]}</p>}
 <form key={offer.url+"-"+(watch?.target??"new")} onSubmit={e=>{e.preventDefault();const target=Number(new FormData(e.currentTarget).get("target"));if(target>0&&Number.isFinite(target))save({watches:[...others,{id:product.id,condition,target}]})}}>
 <label>{t("builder.condition."+condition)} · {l[3]}<input name="target" className="input" required type="number" inputMode="decimal" min="1" step="0.01" defaultValue={watch?.target??Math.floor(offer.price*.95)}/></label>
 <button className="btn btn-primary">{l[4]}</button></form>
 {!watch?.stockOnly&&<button className="btn btn-secondary" onClick={()=>save({watches:[...others,{id:product.id,condition,target:offer.price,stockOnly:true}]})}>{back[locale]}</button>}
 <div role="status">{watch&&<><strong>{watch.stockOnly?stockLabel[locale]:l[11]+" · "+formatMad(watch.target,locale)}</strong> <button className="btn btn-secondary" onClick={()=>save({watches:others})}>{l[5]}</button></>}</div>
 <p>{l[6]}</p>{unavailable&&<p role="alert">{l[9]}</p>}
 </section>
}
