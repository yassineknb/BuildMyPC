import type {Offer} from "./market";
import type {Quote} from "./quote-state";
export type Watch = {id:string; condition:Offer["condition"]; target:number;stockOnly?:boolean};
export type History = Record<string, {at:string;price:number}[]>;

// One observation per seller per day. Never create points from fallback estimates.
export function recordChecks(history:History, rows:Quote[]){
  const next={...history};
  for(const row of rows) {
    if(!row.liveAt||!Number.isFinite(Date.parse(row.liveAt))||!(row.price>0))continue;
    const points=next[row.url]??[];
    const last=points.at(-1);
    if(last && last.at>=row.liveAt)continue;
    const sameDay=last?.at.slice(0,10)===row.liveAt.slice(0,10);
    next[row.url]=[...(sameDay?points.slice(0,-1):points),{at:row.liveAt,price:row.price}].slice(-30);
  }
  return next;
}

export function targetOffer(watch:Watch,offers:Offer[],now:number){
  return offers.filter(o=>o.condition===watch.condition && o.stock==="InStock" &&
    (watch.stockOnly||o.price<=watch.target) && o.liveAt && Date.parse(o.liveAt)>now-1200000 && Date.parse(o.liveAt)<=now+60000)
    .sort((a,b)=>a.price-b.price)[0];
}
