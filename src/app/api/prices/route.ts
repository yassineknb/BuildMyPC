import {market,type Offer} from "@/lib/market";
import {readOffer} from "@/lib/offer-parser";
export const dynamic="force-dynamic";
export const runtime="nodejs";
const offers=Object.values(market).flat().sort((a,b)=>Number(b.condition==="used")-Number(a.condition==="used"));
const cache=new Map<string,Pick<Offer,"url"|"price"|"stock"|"liveAt">>();
let running=false,next=0,done=0,version=0;
const delay=(ms:number)=>new Promise(r=>setTimeout(r,ms));
async function update(o:Offer){
 const res=await fetch(o.url,{redirect:"error",cache:"no-store",signal:AbortSignal.timeout(11000),headers:{Accept:"text/html"}});
 if(!res.ok||!res.body||!res.headers.get("content-type")?.includes("text/html"))return;
 const reader=res.body.getReader(),decoder=new TextDecoder();
 let html="";
 try{while(html.length<2500000){const block=await reader.read();if(block.done)break;html+=decoder.decode(block.value,{stream:true})}}finally{await reader.cancel()}
 const parsed=readOffer(html,o);
 if(parsed)cache.set(o.url,{url:o.url,...parsed,liveAt:new Date().toISOString()});
}
async function sweep(){
 running=true;done=0;version=Date.now();cache.clear();
 const groups=new Map<string,Offer[]>();
 for(const o of offers){const key=new URL(o.url).hostname;if(!groups.has(key))groups.set(key,[]);groups.get(key)!.push(o)}
 const queue=Array.from(groups.values()).sort((a,b)=>Number(b[0].condition==="used")-Number(a[0].condition==="used")||b.length-a.length);
 async function worker(){while(queue.length){const group=queue.shift()!;
 for(const o of group){try{await update(o)}catch{/* An unavailable listing stays dated. */}done++;await delay(600)}}}
 try{await Promise.all(Array.from({length:5},worker))}finally{next=Date.now()+900000;running=false}
}
export async function GET(){
 if(!running&&Date.now()>=next)void sweep();
 return Response.json({running,version,done,total:offers.length,rows:Array.from(cache.values())},{headers:{"Cache-Control":"no-store"}});
}
