"use client";
import {useEffect,useState} from "react";
import {statuses,totals,csv,type Entry} from "@/lib/ledger";
import {useLive} from "@/lib/live-prices";

export function Console(){
 const [secret,set]=useState(""),[level,role]=useState(""),[all,show]=useState<Entry[]>([]),[msg,say]=useState("");
 const [filter,find]=useState(""),[kind,select]=useState(""),[since,date]=useState("");
 const data=useLive();
 useEffect(()=>{if(!level)return;const id=setTimeout(()=>location.reload(),15*60000);return()=>clearTimeout(id)},[level]);
 async function send(row?:Record<string,unknown>){
  say("Working…");
  try{
   const res=await fetch("/api/operations",{method:row?"POST":"GET",cache:"no-store",headers:{Authorization:"Bearer "+secret,"Content-Type":"application/json"},body:row?JSON.stringify(row):undefined});
   if(!res.ok){say(res.status===409?"Record the written agreement with this shop first.":res.status===400?"Check the reference, shop and amount. Agreements and campaigns need terms.":res.status===401?"Check your access key.":"Unable to load. Check storage and retry.");return}
   const result=await res.json();role(result.level);show(result.records);say(row?"Record saved.":"");
  }catch{say("Connection lost. Reload before retrying.")}
 }
 const rows=all.filter(x=>(!kind||x.kind===kind)&&(!since||x.created>=since)&&[x.ref,x.shop,x.detail].join(" ").toLowerCase().includes(filter.toLowerCase()));
 function download(type:string){
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([type==="csv"?csv(rows):JSON.stringify(all)],{type:"application/octet-stream"}));a.download="private-sales."+type;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 const count=(s:string)=>rows.filter(r=>r.kind===s).length;
 const budgets=rows.filter(x=>x.kind==="results").map(x=>Number(x.ref));
 const parts=new Map<string,number>();for(const x of rows)if(x.kind==="part")parts.set(x.ref,1+(parts.get(x.ref)??0));
 return <div className="trade container-page"><h1>Retail operations</h1>
 <p role="status">{msg}</p>
 {!level?<form className="trade-card" onSubmit={e=>{e.preventDefault();send()}}>
 <label>Private access key<input className="input" type="password" required value={secret} onChange={e=>set(e.target.value)}/></label>
 <button className="btn btn-primary">Sign in</button></form>:<>
 <div className="flex flex-wrap gap-3"><button className="btn btn-secondary" onClick={()=>location.reload()}>Sign out</button>
 <button className="btn btn-secondary" onClick={()=>send()}>Refresh</button>
 <button className="btn btn-secondary" onClick={()=>download("csv")}>Export filtered CSV</button>
 <button className="btn btn-secondary" onClick={()=>download("json")}>Snapshot JSON</button></div>
 <p>Latest {all.length} records (up to 1,000). Orders show their latest status. Opening a draft does not prove a sale. Keep exports private.</p>
 <div className="trade-card"><div className="grid gap-3 md:grid-cols-3">
 <label>Shop, product or reference<input className="input" value={filter} onChange={e=>find(e.target.value)}/></label>
 <label>Since (UTC)<input type="date" className="input" value={since} onChange={e=>date(e.target.value)}/></label>
 <label>Type<select className="input" value={kind} onChange={e=>select(e.target.value)}><option value="">All</option>{[...new Set(all.map(x=>x.kind))].map(k=><option key={k}>{k}</option>)}</select></label></div>
 <div className="grid gap-4 sm:grid-cols-4">{Object.entries(totals(rows)).map(([k,v])=><p key={k}>{k}<br/><strong>{v.toFixed(2)} MAD</strong></p>)}</div>
 <p>{["visit","guide","results","configure","save","share","compare","assistance","offer","quote","assembly","partner","inquiry","sponsor","impression","confirmed","delivered","paid"].map(k=>k+" "+count(k)).join(" · ")}</p>
 <p>Paid orders / tracked quote drafts {count("quote")+count("assembly")?Math.round(count("paid")*100/(count("quote")+count("assembly")))+"%":"—"} · Activity ratio only. Manual orders may have other sources.</p>
 <p>Mean suggested budget {budgets.length?Math.round(budgets.reduce((a,b)=>a+b,0)/budgets.length)+" MAD":"—"} · Top parts {[...parts].sort((a,b)=>b[1]-a[1]).slice(0,4).map(([k,n])=>k+" × "+n).join(", ")||"—"}</p>
 <p>Price checks {data.rows.length} verified / {data.total} listings · {data.offline?"Offline":data.running?"Checking":"Scan finished"}</p>
 <details><summary>Shop check issues</summary><pre className="whitespace-pre-wrap">{JSON.stringify((data as {issues?:unknown}).issues??{},null,2)}</pre></details>
 </div>
 {level==="owner"&&<details className="my-5"><summary className="cursor-pointer font-bold">Record an agreement, order, expense or campaign</summary>
 <form className="trade-card" onSubmit={e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.currentTarget));if(confirm("Save current status? The same order reference updates the existing record."))send({...v,ref:String(v.ref).trim().toUpperCase(),amount:Number(v.amount)})}}>
 <label>Status<select className="input" name="kind">{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Unique reference (reuse to update order)<input className="input" required name="ref" minLength={3} maxLength={50}/></label>
 <label>Shop domain<input className="input" name="shop" required/></label>
 <label>Commission or cost in MAD<input className="input" name="amount" min="0" step=".01" type="number" required defaultValue="0"/></label>
 <label>Terms, expiry, campaign dates or settlement note (no customer details)<input className="input" name="detail" maxLength={300}/></label>
 <button className="btn btn-primary">Save record</button></form></details>}
 <section className="trade-card my-4"><h2>Activity</h2>{rows.map(r=><div className="border-b border-line py-2" key={r.id}><strong>{r.kind} · {r.shop} · {r.ref}</strong> {r.amount>0&&r.amount+" MAD"}<p>{r.detail}</p><small>{new Date(r.created).toLocaleString()}</small></div>)}</section>
 </>}</div>
}
