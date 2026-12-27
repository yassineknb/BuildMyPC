"use client";
import type {ComponentProps} from "react";
import {domain,listingUrl,record} from "@/lib/commerce";
export function OfferLink({url,...props}:Omit<ComponentProps<"a">,"href">&{url:string}){
 return <a {...props} href={listingUrl(url)} target="_blank" rel="noopener noreferrer"
   onClick={()=>record("offer",domain(url))}/>;
}
