import {useEffect,useState} from "react";
import type {PartRow} from "./build-view";

// No contact details or budget in storage. Same request, same tab, same reference.
export function quoteKey(build:string,rows:PartRow[],recipient:string,assembly:boolean) {
  return "buildmypc.quote."+JSON.stringify([build,recipient,assembly,
    rows.map(({product,condition})=>[product.id,condition])]);
}
export function getReference(key:string,storage?:Pick<Storage,"getItem"|"setItem">) {
  const fresh=()=>"BM-"+crypto.randomUUID().slice(0,8).toUpperCase();
  try {
    const tab=storage??window.sessionStorage;
    const found=tab.getItem(key);
    if(found&&/^BM-[A-F0-9]{8}$/.test(found))return found;
    const value=fresh();
    tab.setItem(key,value);
    return value;
  } catch {return fresh()}
}
export function useQuoteReference(key:string) {
  const [last,setLast]=useState({key:"",value:""});
  useEffect(()=>{if(key)setLast({key,value:getReference(key)})},[key]);
  return last.key===key?last.value:"";
}
