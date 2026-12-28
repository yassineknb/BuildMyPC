import type { Offer } from "./market";
import type { PartRow } from "./build-view";
import {compareOffers} from "./quote-state";

export const owner = {email:"yassinekhanboub2@gmail.com",phone:"212774354195"};
// Published sales numbers on each shop's own website. No endorsement or payment implied.
export const contacts:Record<string,string>={
  "maxgaming.ma":"212662393713", "micromad.ma":"212675315577",
  "pcgamercasa.ma":"212697694132", "rightech.ma":"212708270270",
};
export function wa(phone:string,message:string){
  return "https://wa.me/"+phone+"?text="+encodeURIComponent(message);
}
export function domain(url:string){return new URL(url).hostname.replace(/^www\./,"")}

export function plan(rows:PartRow[],offers:Record<string,Offer[]>,store="",inStock=false,priceFirst=false){
  const lines=rows.map(row=>{
    const choices=(offers[row.product.id]??[]).filter(o=>o.condition===row.condition &&
      o.stock!=="OutOfStock" && (!inStock||o.stock==="InStock") && (!store||domain(o.url)===store));
    return {row,offer:choices.sort(priceFirst?(a,b)=>a.price-b.price||compareOffers(a,b):compareOffers)[0] as Offer|undefined};
  });
  const available=lines.flatMap(l=>l.offer?[l.offer]:[]);
  return {lines,matched:available.length,total:available.reduce((t,o)=>t+o.price,0),
    stocked:available.filter(o=>o.stock==="InStock").length,shops:new Set(available.map(o=>domain(o.url))).size};
}
export function storeChoices(rows:PartRow[],offers:Record<string,Offer[]>,inStock:boolean){
  const shops=new Set(rows.flatMap(row=>(offers[row.product.id]??[]).map(o=>domain(o.url))));
  return [...shops].map(host=>({host,...plan(rows,offers,host,inStock)})).filter(s=>s.matched)
    .sort((a,b)=>b.matched-a.matched||b.stocked-a.stocked||a.total-b.total||a.host.localeCompare(b.host));
}
export const actions=["offer","quote","assembly","partner","help"] as const;
export type Action=typeof actions[number];
// Public merchant-issued tags only. Add a shop after written agreement.
export type Agreements = Readonly<Record<string,{parameter:string;code:string}>>;
export const agreements:Agreements = {};
export function referralTag(url:string,partners=agreements){
  const target=new URL(url);
  const key=domain(url);
  if(target.protocol!=="https:"||!Object.hasOwn(partners,key))return null;
  const tag=partners[key];
  if(!/^[a-z][a-z0-9_-]{0,39}$/i.test(tag.parameter)||/^utm_/i.test(tag.parameter)||
    !/^[a-z0-9_.-]{1,100}$/i.test(tag.code)||target.searchParams.has(tag.parameter))return null;
  return tag;
}
export function listingUrl(url:string,partners=agreements){
  const out=new URL(url);
  out.searchParams.set("utm_source","buildmypc");
  out.searchParams.set("utm_medium","referral");
  out.searchParams.set("utm_campaign","ma_parts");
  const tag=referralTag(url,partners);
  if(tag)out.searchParams.set(tag.parameter,tag.code);
  return out.href;
}
export function record(action:Action,shop:string){
  try{if(localStorage.getItem("buildmypc.tracking")!=="yes")return}catch{return}
  if(navigator.doNotTrack==="1" || (navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl)return;
  void fetch("/api/referral",{method:"POST",credentials:"omit",keepalive:true,referrerPolicy:"origin",
    headers:{"Content-Type":"application/json"},body:JSON.stringify({action,shop})}).catch(()=>{});
}
