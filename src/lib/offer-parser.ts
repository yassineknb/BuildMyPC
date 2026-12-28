import type {Offer} from "./market";
export function readOffer(html:string,base:Offer){
 const clean=(v:string)=>v.toLowerCase().replace(/&(?:#0*39|#821[167]|quot|apos|rsquo|lsquo|amp|nbsp|ndash);/g,"").replace(/[^a-z0-9]/g,"");
 const heading=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1].replace(/<[^>]*>/g,"").trim();
 // A shop notice can replace the page heading. Only use product metadata
 // if the canonical URL and the full product name both match this listing.
 if(!clean(base.title))return null;
 if(!heading||clean(heading)!==clean(base.title)){
   const metaTitle=html.match(/property=["']og:title["']\s+content=["']([^"]+)"/i)?.[1]?.replace(/\s+(?:- Maroc|\| UltraPC)$/i,"");
   const url=html.match(/property=["']og:url["']\s+content=["']([^"']+)["']/i)?.[1];
   if(url!==base.url||!metaTitle||clean(metaTitle)!==clean(base.title))return null;
 }
 // Only a single matching product with a single explicit MAD offer qualifies.
 for(const block of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){
   try{
     const root=JSON.parse(block[1]);
     const entities=Array.isArray(root)?root:root?.["@graph"]??[root];
     if(!Array.isArray(entities))continue;
     const products=entities.filter(x=>x?.["@type"]==="Product"&&typeof x.name==="string"&&clean(x.name)===clean(base.title));
     if(products.length!==1)continue;
     const raw=products[0].offers;
     const offer=Array.isArray(raw)?raw.length===1?raw[0]:null:raw;
     if(!offer||offer["@type"]!=="Offer")continue;
     if(offer.url&&offer.url!==base.url)return null;
     if(!/^(MAD|DH|DHS)$/i.test(offer.priceCurrency))return null;
     const price=Number(offer.price);
     if(!Number.isFinite(price)||price<base.price*.55||price>base.price*1.65)return null;
     const state=String(offer.availability??"").split("/").pop();
     const stock:Offer["stock"]=!heading||clean(heading)!==clean(base.title)?"Unknown":
      state==="InStock"?"InStock":state==="OutOfStock"?"OutOfStock":state==="PreOrder"||state==="BackOrder"?"Order":"Unknown";
     return {price,stock};
   }catch{continue}
 }
 const meta=html.match(/product:price:amount["']\s+content=["']([\d.]+)["']/i)?.[1];
 const currency=html.match(/product:price:currency["']\s+content=["']([A-Z]+)["']/i)?.[1]??html.match(/"priceCurrency"\s*:\s*"([A-Z]+)"/i)?.[1];
 if(currency&&!/^(MAD|DH|DHS)$/i.test(currency))return null;
 const price=Number(meta??html.match(/"price"\s*:\s*"?([\d.]+)"?(?=\s*[,}])/)?.[1]);
 if(!Number.isFinite(price)||price<base.price*.55||price>base.price*1.65)return null;
 const status=html.match(/schema.org\/(InStock|OutOfStock|PreOrder|BackOrder)/i)?.[1]?.toLowerCase();
 const stock:Offer["stock"]=status==="instock"?"InStock":status==="outofstock"?"OutOfStock":status?"Order":"Unknown";
 return {price,stock:heading&&clean(heading)===clean(base.title)?stock:"Unknown" as const};
}
