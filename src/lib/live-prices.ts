"use client";
import { create } from "zustand";
import { market, listingPrices } from "./market";
import { applyQuote, compareOffers, mergeQuotes, type Quote } from "./quote-state";
import { PRODUCTS } from "./catalog";
import { useBuildStore } from "./store";
const original = structuredClone(market);
// Preserve the exact catalog values that produced the server HTML. Other
// components can restore session quotes before the homepage is interactive.
export const initialPrices = Object.fromEntries(PRODUCTS.map(({id,price})=>[id,{
  productId:id,newPrice:price.newPrice,usedPrice:price.usedPrice,
  verifiedAt:price.lastChecked,status:"pending" as const
}]));
const cacheKey = "buildmypc.recent-shop-quotes";
const sellers = new Map(Object.values(original).flat().map(o=>[o.url,o]));

function restoreChecks() {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(cacheKey) || "[]");
    if (!Array.isArray(saved)) return;
    const rows: Quote[] = [];
    for (const row of saved) {
      const listing = sellers.get(row?.url);
      if (!listing || !Number.isFinite(row.price) || row.price < listing.price*.55 ||
        row.price > listing.price*1.65 || typeof row.liveAt !== "string" ||
        !["InStock","OutOfStock","Order","Unknown"].includes(row.stock)) continue;
      rows.push({url:listing.url,price:row.price,stock:row.stock,liveAt:row.liveAt});
    }
    if (rows.length) publish({...useLive.getState(),rows});
  } catch { /* Private browsing can disable storage. */ }
}
type Refresh = {version:number;done:number;total:number;running:boolean;rows:Quote[];offline?:boolean};
// Hydrating cards must read the same offers as the server, even if another
// part of the page has already restored recent quotes from this tab.
export const useLive = create<Refresh & { offers: typeof market }>(()=>({offers:original,version:0,done:0,total:0,running:true,rows:[]}));

function publish(state:Refresh) {
  const before = useLive.getState();
  let offers = before.offers;
  const rows = mergeQuotes(before.rows, state.rows, Date.now());
  if (rows.length !== before.rows.length || rows.some((row,i)=>row!==before.rows[i])) {
    try { sessionStorage.setItem(cacheKey, JSON.stringify(rows)); } catch { /* Memory only. */ }
    const values = new Map(rows.map(r=>[r.url,r]));
    for (const p of PRODUCTS) {
      market[p.id] = original[p.id].map(base=>applyQuote(base,values.get(base.url)))
        .sort(compareOffers);
      p.price = listingPrices(p.id);
    }
    offers = {...market};
    if (useBuildStore.getState().hasHydrated)
      useBuildStore.setState(s=>({priceOverrides:{...s.priceOverrides}}));
  }
  useLive.setState({...state, rows, offers, offline:!!state.offline});
}

export function watchPrices() {
  let polling=false;
  let disposed=false, timer:ReturnType<typeof setTimeout>;
  async function poll() {
    if(polling)return;
    if(document.hidden){timer=setTimeout(poll,10000);return}
    polling=true;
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
    polling=false;
    if(!disposed)timer=setTimeout(poll,wait);
  }
  restoreChecks();
  function resume(){if(!document.hidden&&!disposed){clearTimeout(timer);timer=setTimeout(poll,100)}}
  window.addEventListener("online",resume);
  timer=setTimeout(poll,300);
  return ()=>{disposed=true;window.removeEventListener("online",resume);clearTimeout(timer)};
}
