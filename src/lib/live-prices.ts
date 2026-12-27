"use client";
import { create } from "zustand";
import { market, listingPrices, type Offer } from "./market";
import { applyQuote, mergeQuotes, type Quote } from "./quote-state";
import { PRODUCTS } from "./catalog";
import { useBuildStore } from "./store";
const original = structuredClone(market);
type Refresh = {version:number;done:number;total:number;running:boolean;rows:Quote[];offline?:boolean};
export const useLive = create<Refresh>(()=>({version:0,done:0,total:0,running:true,rows:[]}));
const rank = (o:Offer) => ["InStock","Order","Unknown","OutOfStock"].indexOf(o.stock)+(o.liveAt?0:4);

function publish(state:Refresh) {
  const before = useLive.getState();
  const rows = mergeQuotes(before.rows, state.rows, Date.now());
  if (rows.length !== before.rows.length || rows.some((row,i)=>row!==before.rows[i])) {
    const values = new Map(rows.map(r=>[r.url,r]));
    for (const p of PRODUCTS) {
      market[p.id] = original[p.id].map(base=>applyQuote(base,values.get(base.url)))
        .sort((a,b)=>rank(a)-rank(b)||a.price-b.price);
      p.price = listingPrices(p.id);
    }
    if (useBuildStore.getState().hasHydrated)
      useBuildStore.setState(s=>({priceOverrides:{...s.priceOverrides}}));
  }
  useLive.setState({...state, rows, offline:!!state.offline});
}

export function watchPrices() {
  let disposed=false, timer:ReturnType<typeof setTimeout>;
  async function poll() {
    let wait=60000;
    try {
      const res=await fetch("/api/prices",{cache:"no-store",signal:AbortSignal.timeout(18000)});
      if(!res.ok) throw Error();
      const state:Refresh=await res.json();
      if(disposed)return;
      wait=state.running?6000:60000;
      publish(state);
    } catch {
      if(!disposed) {
        publish({version:0,done:0,total:0,running:false,rows:[],offline:true});
        wait=15000;
      }
    }
    if(!disposed)timer=setTimeout(poll,wait);
  }
  timer=setTimeout(poll,300);
  return ()=>{disposed=true;clearTimeout(timer)};
}
