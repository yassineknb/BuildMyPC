"use client";
import type {ComponentProps} from "react";
import {useI18n} from "@/lib/i18n";
import {domain,listingUrl,record,referralTag} from "@/lib/commerce";
export function OfferLink({url,children,...props}:Omit<ComponentProps<"a">,"href">&{url:string}){
 const {locale}=useI18n();
 const paid=!!referralTag(url);
 return <a {...props} href={listingUrl(url)} target="_blank" rel={paid?"sponsored noopener noreferrer":"noopener noreferrer"}
   onClick={()=>record("offer",domain(url))}>{children}
   {paid&&<small>{{en:"Affiliate link · we may earn a commission",fr:"Lien affilié · commission possible",ar:"رابط إحالة قد نكسب منه عمولة"}[locale]}</small>}</a>;
}
