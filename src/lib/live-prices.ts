"use client";
import {create} from "zustand";
import {market,listingPrices,type Offer} from "./market";
import {PRODUCTS} from "./catalog";
import {useBuildStore} from "./store";
const original=structuredClone(market);
type Refresh={version:number;done:number;total:number;running:boolean;rows:Pick<Offer,"url"|"price"|"stock"|"liveAt">[]};
export const useLive=create<Refresh>(()=>({version:0,done:0,total:0,running:true,rows:[]}));
const rank=(o:Offer)=>["InStock","Order","Unknown","OutOfStock"].indexOf(o.stock)+(o.liveAt?0:4);
let previous="";
export function watchPrices(){
 let disposed=false,timer:ReturnType<typeof setTimeout>;
 async function poll(){
 let wait=60000;
 try{
 const res=await fetch("/api/prices",{cache:"no-store",signal:AbortSignal.timeout(12000)});
 if(!res.ok)throw Error();
 const state:Refresh=await res.json();if(disposed)return;
 wait=state.running?6000:60000;
 const revision=state.version+"-"+state.done+"-"+state.running;
 if(previous!==revision){
 previous=revision;
 const values=new Map(state.rows.map(r=>[r.url,r]));
 for(const p of PRODUCTS){
 market[p.id]=original[p.id].map((base):Offer=>{
 const r=values.get(base.url);
 return r?.liveAt?{...base,price:r.price,stock:r.stock,liveAt:r.liveAt,checkedOn:r.liveAt.slice(0,10)}:{...base,stock:"Unknown"};
 }).sort((a,b)=>rank(a)-rank(b)||a.price-b.price);
 p.price=listingPrices(p.id);
 }
 if(useBuildStore.getState().hasHydrated)useBuildStore.setState(s=>({priceOverrides:{...s.priceOverrides}}));
 useLive.setState(state);
 }
 }catch{if(!disposed){
 previous="";
 for(const p of PRODUCTS){market[p.id]=market[p.id].map(o=>({...o,stock:"Unknown",liveAt:undefined}));p.price=listingPrices(p.id)}
 if(useBuildStore.getState().hasHydrated)useBuildStore.setState(s=>({priceOverrides:{...s.priceOverrides}}));useLive.setState({rows:[],running:false,total:0,done:0});
 }}
 if(!disposed)timer=setTimeout(poll,wait);
 }
 timer=setTimeout(poll,1200);return ()=>{disposed=true;clearTimeout(timer)}
}
