import {market} from "@/lib/market";
import {contacts,domain,actions} from "@/lib/commerce";

const shops=new Set(Object.values(market).flat().map(o=>domain(o.url)));
export async function POST(req:Request){
  const origin=req.headers.get("origin");
  // Next may reconstruct req.url using an internal hostname behind a proxy.
  const host=req.headers.get("host");
  const local=host && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  if(!host || (origin!=="https://"+host && !(local && origin==="http://"+host)) || req.headers.get("sec-fetch-site")==="cross-site")
    return new Response(null,{status:403});
  if(req.headers.get("dnt")==="1"||req.headers.get("sec-gpc")==="1")return new Response(null,{status:204});
  const length=Number(req.headers.get("content-length"));
  if(!length||length>200||req.headers.get("content-type")!=="application/json")return new Response(null,{status:400});
  const value=await req.json().catch(()=>null);
  const action=actions.find(a=>a===value?.action);
  const shop=value?.shop;
  if(!action||typeof shop!=="string"||Object.keys(value).length!==2||
    !(action==="offer"?shops.has(shop):shop==="buildmypc"||((action==="quote"||action==="assembly")&&Object.hasOwn(contacts,shop))))
    return new Response(null,{status:400});
  // Intent counts only. These events must never be used to settle commissions.
  console.info("bmpc.intent",action,shop);
  return new Response(null,{status:204});
}
