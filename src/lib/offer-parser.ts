import type {Offer} from "./market";
export function readOffer(html:string,base:Offer){
 const clean=(v:string)=>v.toLowerCase().replace(/&(?:#0*39|#821[167]|quot|apos|rsquo|lsquo|amp|nbsp|ndash);/g,"").replace(/[^a-z0-9]/g,"");
 const heading=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1].replace(/<[^>]*>/g,"").trim();
 if(!heading||!clean(heading)||clean(heading)!==clean(base.title))return null;
 const meta=html.match(/product:price:amount["']\s+content=["']([\d.]+)["']/i)?.[1];
 const currency=html.match(/product:price:currency["']\s+content=["']([A-Z]+)["']/i)?.[1]??html.match(/"priceCurrency"\s*:\s*"([A-Z]+)"/i)?.[1];
 if(currency&&!/^(MAD|DH|DHS)$/i.test(currency))return null;
 const price=Number(meta??html.match(/"price"\s*:\s*"?([\d.]+)"?(?=\s*[,}])/)?.[1]);
 if(!Number.isFinite(price)||price<base.price*.55||price>base.price*1.65)return null;
 const status=html.match(/schema.org\/(InStock|OutOfStock|PreOrder|BackOrder)/i)?.[1]?.toLowerCase();
 const stock:Offer["stock"]=status==="instock"?"InStock":status==="outofstock"?"OutOfStock":status?"Order":"Unknown";
 return {price,stock};
}
