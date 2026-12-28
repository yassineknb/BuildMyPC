import type {PartRow} from "./build-view";
import type {Offer} from "./market";
export const cities=["Casablanca","Rabat","Salé","Tanger","Marrakech","Fès","Agadir","Meknès","Oujda","Kénitra","Tétouan","El Jadida","Nador","Safi","Béni Mellal","Mohammedia","Laâyoune","Dakhla"];
export type Reply={id:string;shop:string;parts:number;shipping:number;assembly:number;warranty:string;until:string;status:"received"|"selected"|"declined";ref:string;collection:boolean;city:string};
export function validReply(r:Reply){
 return !!r && ["id","shop","warranty","until","ref","city"].every(k=>typeof r[k as keyof Reply]==="string")&&
   !!r.shop.trim()&&r.shop.length<=90&&r.warranty.length<=120&&r.city.length<=60&&typeof r.collection==="boolean"&&
   /^BM-[A-F0-9]{8}$/.test(r.ref)&&/^\d{4}-\d{2}-\d{2}$/.test(r.until)&&Number.isFinite(Date.parse(r.until))&&
   ["received","selected","declined"].includes(r.status)&&r.parts>0&&(!r.collection||r.shipping===0)&&
   [r.parts,r.shipping,r.assembly].every(n=>Number.isFinite(n)&&n>=0&&n<=1e6);
}
export function landed(r:Reply){return Math.round((r.parts+r.assembly+r.shipping)*100)/100}
export function moroccoDay(now=new Date()){
 return new Intl.DateTimeFormat("sv-SE",{timeZone:"Africa/Casablanca",year:"numeric",month:"2-digit",day:"2-digit"}).format(now);
}
export function rankReplies(rows:Reply[],today=moroccoDay()){
 const stale=(r:Reply)=>Number(r.until<today||r.status==="declined");
 return rows.filter(validReply).sort((a,b)=>stale(a)-stale(b)||landed(a)-landed(b));
}
export function listIdentity(rows:PartRow[]){
 return rows.map(r=>r.product.id+"."+r.condition).sort().join("|");
}
export function energyCost(watts:number,hours:number,tariff:number,days=30){
 if(![watts,hours,tariff,days].every(n=>Number.isFinite(n)&&n>=0)||hours>24||days>366)return null;
 const kwh=watts*hours*days/1000;
 return {kwh,cost:Math.round(kwh*tariff*100)/100};
}
export function verifiedDrop(offer:Offer,points:{at:string;price:number}[],now=Date.now()){
 if(!offer.liveAt||offer.stock!=="InStock"||!Number.isFinite(Date.parse(offer.liveAt))||Date.parse(offer.liveAt)<now-1200000||Date.parse(offer.liveAt)>now+60000)return null;
 const previous=points.filter(p=>Date.parse(p.at)<Date.parse(offer.liveAt!)&&p.at.slice(0,10)!==offer.liveAt!.slice(0,10)&&p.price>0).at(-1);
 return previous&&previous.price>offer.price?{before:previous.price,saving:previous.price-offer.price,at:previous.at}:null;
}
