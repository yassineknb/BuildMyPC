"use client";
import {useRef,useState} from "react";
import {basket,header,report,type Fields,type Pilot} from "@/lib/pilot";
import {PRODUCTS} from "@/lib/catalog";
type Session={data:Pilot;admin:boolean};
const input=(name:string,label:string,raw="",type="text")=><label>{label}<input name={name} defaultValue={raw} required className="input" type={type} step={type==="number"?"0.01":undefined} min={type==="number"?0:undefined}/></label>;
const check=(name:string,label:string)=><label className="trade-check"><input type="checkbox" name={name}/>{label}</label>;
const pick=(name:string,items:string[],value?:string)=><select className="input" aria-label={name} name={name} defaultValue={value}>{items.map(x=><option key={x}>{x}</option>)}</select>;
export function Desk(){
 const secret=useRef(""),[notice,say]=useState(""),[token,showKey]=useState("");
 const [session,set]=useState<Session>(),[mid,choose]=useState(""),[busy,wait]=useState(false);
 const [invoice,preview]=useState("");
 const [city,region]=useState(""),[ids,select]=useState("");
 const data=session?.data,admin=session?.admin;
 const shop=data?.shops.find(s=>s.id===mid)??data?.shops[0];
 const stats=data&&report(data,shop?.id);
 async function send(v:Fields){
  wait(true);say("");
  try{
   const response=await fetch("/api/pilot",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+secret.current},body:JSON.stringify({merchant:shop?.id??"",...v})});
   const body=await response.json();
   if(!response.ok)throw Error(body.error);
   if(body.token){showKey(body.token);return}
   set(body);showKey("");say(v.op==="view"?"Updated":"Saved");
  }catch(e){say(e instanceof Error?e.message:"Try again")}finally{wait(false)}
 }
 const form=(op:string,title:string,children:React.ReactNode,extras:Fields={})=><form className="grid gap-3 my-3 no-print" onSubmit={e=>{
  e.preventDefault();const fd=new FormData(e.currentTarget);const v=Object.fromEntries(fd) as Fields;
  if(op==="login"){secret.current=v.key;e.currentTarget.reset();void send({op:"view"})}
  else void send({op,...extras,...v});
 }}><strong>{title}</strong>{children}<button className="btn btn-secondary" disabled={busy}>{title}</button></form>;
 return <div className="container-page trade">
 <h1>Merchant pilot</h1><p>Private local workspace · MAD · no payments or public advertising.</p>
 <div role="status" className="trade-warning sticky top-16 z-10">{busy?"Working…":notice||"Local data only"}</div>
 {!session?<div className="trade-grid"><section className="trade-card">{form("login","Open workspace",input("key","Private key","","password"))}</section>
 <section className="trade-card">{token?<><strong>Keep this private merchant key. It is shown once. Registration is pending owner verification.</strong><code>{token}</code></>:form("register","Register a shop",<>{input("name","Business name")}{input("domain","Store domain without https://")}{input("city","City")}</>)}</section></div>:data&&<>
 <div className="flex gap-4 flex-wrap no-print"><button className="trade-back" onClick={()=>send({op:"view"})}>Refresh</button><button className="trade-back" onClick={()=>window.print()}>Print report</button><button className="trade-back" onClick={()=>{secret.current="";set(undefined);choose("");say("")}}>Sign out</button></div>
 <section className="trade-card"><h2>{admin?"Administrator":"Merchant"}</h2>
 {admin&&<p>{data.shops.length} registered · {report(data).net} MAD net received · {report(data).due} MAD due</p>}
 {shop&&<label>Shop<select className="input" value={shop.id} onChange={e=>choose(e.target.value)}>{data.shops.map(s=><option key={s.id} value={s.id}>{s.name} · {s.domain}</option>)}</select></label>}
 {admin&&<details><summary>Suggested monthly prices</summary>{form("pricing","Update plan",<>{pick("tier",Object.keys(data.plans).slice(1))}{input("amount","Monthly price in MAD","","number")}</>)}</details>}
 <p>{Object.entries(data.plans).map(([plan,n])=>plan+" "+n+" MAD").join(" · ")}</p>
 </section>
 {shop&&<div key={shop.id} className="trade-grid mt-5">
 <section className="trade-card">
 <h2>{shop.name} · {shop.state}</h2><p>{shop.domain} · {shop.city} · {shop.tier} · {shop.rate}% commission · {shop.leadFee} MAD per qualified lead</p>
 {admin&&<details><summary>Review shop and negotiated terms</summary>{form("terms","Apply terms",<>
 {pick("state",["suspended","verified"],shop.state)}{check("checked","I verified business ownership and agreed terms offline")}{pick("tier",Object.keys(data.plans),shop.tier)}
 {input("rate","Commission %",String(shop.rate),"number")}{input("fee","Qualified lead fee",String(shop.leadFee),"number")}</>)}</details>}
 {shop.state==="verified"&&<>
 <details><summary>Catalog and delivery · {data.items[shop.id]?.length??0} offers</summary>
 <p>Import replaces this store’s catalog. Columns use canonical IDs, new or used, decimal MAD and available, order or sold. Only your domain is accepted.</p>
 <details><summary>Product IDs</summary>{PRODUCTS.map(p=><p key={p.id}>{p.id} · {p.name}</p>)}</details>
 {form("feed","Replace catalog",<><input aria-label="CSV file" type="file" accept=".csv" onChange={async e=>{const field=e.target.form?.querySelector("textarea");const f=e.target.files?.[0];if(field&&f&&f.size<240000)field.value=await f.text()}}/>
 <textarea key={JSON.stringify(data.items[shop.id])} rows={6} required name="csv" aria-label="Catalog CSV" defaultValue={[header,...(data.items[shop.id]||[]).map(i=>[i.product,i.condition,i.price,i.stock,i.warranty,i.url].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(","))].join("\n")}/>
 {check("authorized","I own or am authorized to supply this feed")}</>)}
 {Object.entries(data.delivery[shop.id]??{}).map(([k,v])=><p key={k}>{k} · {v} MAD</p>)}
 {form("delivery","Save shipping fee",<>{input("city","City")}{input("amount","Delivery MAD","","number")}</>)}</details>
 {admin&&<details><summary>Record an authorized request</summary>{form("lead","Add lead",<>{input("reference","BM reference")}{input("parts","Product IDs separated by commas")}{input("city","Delivery city")}{input("budget","Budget","","number")}{check("consent","Buyer approved sharing with this merchant")}</>)}</details>}
 <h2>Requests</h2>
 {data.leads.filter(l=>l.merchant===shop.id).map(l=><details key={l.id}><summary>{l.reference} · {l.stage} · {l.city} · {l.budget} MAD</summary>
 <p>{l.parts.join(", ")} · {l.fee} MAD per lead</p>
 {l.reply&&<p>{l.reply.parts+l.reply.assembly+l.reply.delivery} MAD · {l.reply.warranty} · valid through {l.reply.until}</p>}
 {["pending","qualified"].includes(l.stage)&&form("reply","Save quote",<>{input("parts","Parts MAD","","number")}{input("assembly","Assembly MAD","","number")}{input("delivery","Delivery MAD","","number")}{input("until","Expiry","","date")}{input("warranty","Warranty and support")}</>,{id:l.id})}
 {l.stage!=="rejected"&&(admin||l.stage!=="disputed")&&form("stage","Update lead",<>{pick("stage",admin?({pending:["qualified","rejected"],qualified:["paid","disputed","rejected"],paid:["disputed"],disputed:["qualified","rejected"]}[l.stage]??[]):["disputed"])}{admin&&check("checked","Verified consent, identity and request")}</>,{id:l.id})}
 {admin&&["paid","qualified"].includes(l.stage)&&!data.charges.some(c=>c.merchant===shop.id&&c.ref===l.reference)&&form("sale","Record sale",<>{input("amount","Eligible order amount","","number")}{check("checked","Matched the reference to a delivered order")}</>,{id:l.id})}</details>)}
 <details><summary>Campaigns and moderation</summary>
 {form("post","Submit sponsored product",<>{input("product","Product ID")}{input("text","Caption")}{input("budget","Spend cap","","number")}{input("cost","Per click","","number")}</>,{kind:"ad"})}
 {admin&&form("post","Record community submission",<>{pick("kind",["review","build"])}{input("text","Public text, no personal data")}</>)}
 {data.posts.filter(p=>p.merchant===shop.id).map(p=><article key={p.id}><strong>{p.kind==="ad"?"Sponsored · "+p.product:p.kind} · {p.state}</strong><p>{p.text}</p>
 {admin&&p.kind==="ad"&&p.state==="approved"&&p.spent+p.cost<=p.budget&&<div className="flex gap-3"><button className="trade-back" onClick={()=>send({op:"event",event:"view",id:p.id})}>Record verified view</button>{p.clicks<p.impressions&&<button className="trade-back" onClick={()=>send({op:"event",event:"click",id:p.id})}>Record verified click</button>}</div>}
 {p.kind==="ad"&&<p>{p.clicks} clicks / {p.impressions} views · {p.spent} / {p.budget} MAD</p>}
 {admin&&form("moderate","Moderate",pick("state",["approved","rejected"]),{id:p.id})}</article>)}</details>
 </>}
 </section><section className="trade-card"><h2>Settlement · {shop.name}</h2>
 {stats&&Object.entries(stats).map(([k,v])=><div key={k}>{k} · <strong>{v??"—"}</strong></div>)}
 {admin&&shop.state==="verified"&&form("charge","Record charge",<>{pick("kind",["expense","subscription","ad"])}{input("ref","Unique invoice or expense reference")}{input("note","Description or billing period")}{input("amount","Amount MAD (plan price used for subscriptions)","0","number")}</>)}
 {data.charges.filter(b=>b.merchant===shop.id).map(b=><article className="border-t border-line pt-3" key={b.id}>
 <strong>{b.ref} · {b.amount} MAD · {b.state}</strong>
 {b.kind!=="expense"&&<button className="trade-back no-print" onClick={()=>preview(b.id)}>Preview pro forma</button>}
 {invoice===b.id&&<div className="bill-sheet" role="region" aria-label="Pro forma">
 <h2>BuildMyPC.ma · Pro forma</h2><p>Draft only · no payment due · not a tax invoice</p>
 <p>{shop.name} · {shop.domain} · {shop.city}</p><p>{b.ref} · {b.date.slice(0,10)} · {b.kind} · {b.note}</p>
 <h2>{b.amount.toFixed(2)} MAD</h2><p>Tax treatment and business details pending approval.</p>
 <button className="btn btn-secondary no-print" onClick={()=>{document.body.classList.add("bill-only");try{window.print()}finally{document.body.classList.remove("bill-only")}}}>Print pro forma</button>
 <button className="trade-back no-print" onClick={()=>preview("")}>Close</button></div>}<p>{b.date.slice(0,10)} · {b.kind} · {b.note}</p>
 {admin&&shop.state==="verified"&&["pending","confirmed","paid"].includes(b.state)&&form("settle","Reconcile",pick("state",b.state==="pending"?["confirmed","rejected"]:b.state==="confirmed"?["paid","rejected"]:["refunded"]),{id:b.id})}</article>)}
 {admin&&<details><summary>Compare delivered baskets · fresh merchant feeds only</summary><input className="input" aria-label="Product IDs" placeholder="Product IDs, comma separated" value={ids} onChange={e=>select(e.target.value)}/><input className="input" placeholder="City" aria-label="City" value={city} onChange={e=>region(e.target.value)}/>
 {basket(data,ids.split(",").map(x=>x.trim()),city).map(r=><p key={r.shop}>{r.shop} · {r.total} MAD including {r.shipping} MAD delivery</p>)}</details>}
 </section></div>}</>}
 </div>
}
