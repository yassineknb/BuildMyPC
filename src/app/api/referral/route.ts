import {campaigns} from "@/lib/campaigns";
import {market} from "@/lib/market";
import {contacts,domain,actions} from "@/lib/commerce";
import {activity,configured,save,throttle,validRequest} from "@/lib/operations";
const shops=new Set(Object.values(market).flat().map(o=>domain(o.url)));
export async function POST(req:Request){
 if(!validRequest(req,420))return new Response(null,{status:403});
 if(req.headers.get("dnt")==="1"||req.headers.get("sec-gpc")==="1")return new Response(null,{status:204});
 if(throttle(req,"intent",75))return new Response(null,{status:429});
 const v=await req.json().catch(()=>null);
 const action=actions.find(a=>a===v?.action);
 const shop=v?.shop,ref=v?.ref??"";
 if(!action||typeof shop!=="string"||typeof ref!=="string"||typeof v.event!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(v.event))return new Response(null,{status:400});
 const valid=action==="sponsor"||action==="impression"?campaigns.some(c=>c.id===ref&&c.store===shop&&Date.parse(c.start)<=Date.now()&&Date.now()<Date.parse(c.end)):action==="offer"?shops.has(shop)&&!ref:
 action==="quote"||action==="assembly"?(shop==="buildmypc"||Object.hasOwn(contacts,shop))&&/^BM-[A-F0-9]{8}$/.test(ref):
 shop==="buildmypc"&&(action==="part"?Object.hasOwn(market,ref):action==="results"?/^\d{4,6}$/.test(ref):!ref);
 if(!valid)return new Response(null,{status:400});
 if(configured){
  try{await save(activity(action,shop,ref,"",v.event))}catch{return new Response(null,{status:503})}
 }else console.info("bmpc.intent",action,shop);
 return new Response(null,{status:204});
}
