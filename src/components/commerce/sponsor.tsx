"use client";
import {useEffect,useRef,useState} from "react";
import {activeCampaign} from "@/lib/campaigns";
import {record,domain} from "@/lib/commerce";
import {useI18n} from "@/lib/i18n";
import {market} from "@/lib/market";
export function Sponsor({product}:{product:string}){
 const {locale}=useI18n();
 const link=useRef<HTMLAnchorElement>(null);
 const [now,update]=useState(0);
 const item=activeCampaign(product,now);
 const offer=item&&market[product]?.find(o=>o.url===item.url&&domain(o.url)===item.store&&o.stock==="InStock");
 useEffect(()=>{update(Date.now());const timer=setInterval(()=>update(Date.now()),30000);return()=>clearInterval(timer)},[]);
 useEffect(()=>{
  if(!item||!offer||!link.current)return;
  const observer=new IntersectionObserver(([entry])=>{if(entry.intersectionRatio>=.5){record("impression",item.store,item.id);observer.disconnect()}},{threshold:.5});
  observer.observe(link.current);return()=>observer.disconnect()
 },[item,offer]);
 if(!item||!offer)return null;
 return <a ref={link} rel="sponsored noopener noreferrer" target="_blank" className="trade-back" href={offer.url} onClick={()=>record("sponsor",item.store,item.id)}>
 {{en:"Sponsored",ar:"إعلان مدفوع",fr:"Sponsorisé"}[locale]} · {item.store} ↗</a>
}
