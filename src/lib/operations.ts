import {timingSafeEqual,createHash,randomUUID} from "node:crypto";
import type {Entry} from "./ledger";
const local=process.env.VERCEL?undefined:process.env.BM_SQLITE;
const url=process.env.BM_SUPABASE_URL?.trim();
const service=process.env.BM_SERVICE_KEY?.trim();
export const configured=!!(local||(url&&/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&service))&&(process.env.BM_OWNER_TOKEN?.trim().length??0)>=40;
export function role(req:Request){
 if(!configured)return null;
 const key=req.headers.get("authorization")??"";
 const digest=(s:string)=>createHash("sha256").update(s).digest();
 for(const [name,secret] of [["owner",process.env.BM_OWNER_TOKEN],["analyst",process.env.BM_ANALYST_TOKEN]] as const)
  if(secret&&secret.trim().length>=40&&timingSafeEqual(digest(key),digest("Bearer "+secret.trim())))return name;
 return null;
}
export function validRequest(req:Request,max:number){
 const host=req.headers.get("host"),origin=req.headers.get("origin");
 return !!host&&(origin==="https://"+host||(/^localhost(:\d+)?$|^127\.0\.0\.1(:\d+)?$/.test(host)&&origin==="http://"+host))
 &&req.headers.get("sec-fetch-site")!=="cross-site"&&req.headers.get("content-type")==="application/json"
 &&Number(req.headers.get("content-length"))>0&&Number(req.headers.get("content-length"))<=max;
}
export function activity(kind:string,shop:string,ref="",detail="",id:string=randomUUID()):Entry{
 return {kind,shop,ref,detail,id,amount:0,created:new Date().toISOString()};
}
// This small deployment reads the most recent 1,000 rows. The database is authoritative.
async function data(row?:Entry,update=false):Promise<Entry[]>{
 if(!configured)throw Error("Storage unavailable");
 if(local){
  const {DatabaseSync}=process.getBuiltinModule("node:sqlite") as typeof import("node:sqlite");
  const db=new DatabaseSync(local);
  try{
   db.exec("CREATE TABLE IF NOT EXISTS log(id TEXT PRIMARY KEY,body TEXT NOT NULL)");
   db.prepare("DELETE FROM log WHERE json_extract(body,'$.created') < ? AND substr(id,9,1)='-' AND length(id)=36 AND id NOT LIKE 'order-%' AND id NOT LIKE 'expense-%' AND id NOT LIKE 'campaign-%' AND id NOT LIKE 'agreement-%'").run(new Date(Date.now()-90*86400000).toISOString());
   if(row){db.prepare(update?"INSERT OR REPLACE INTO log VALUES(?,?)":"INSERT OR IGNORE INTO log VALUES(?,?)").run(row.id,JSON.stringify(row));return []}
   return db.prepare("SELECT body FROM log ORDER BY json_extract(body,'$.created') DESC LIMIT 1000").all().map(v=>JSON.parse(String(v.body)));
  }finally{db.close()}
 }
 const res=await fetch(url+"/rest/v1/bmpc_entries"+(row?"?on_conflict=id":"?order=created.desc&limit=1000"),{
  method:row?"POST":"GET",headers:{apikey:service!,...(service!.startsWith("eyJ")?{Authorization:"Bearer "+service}:{}),"Content-Type":"application/json",Prefer:"resolution="+(update?"merge":"ignore")+"-duplicates,return=minimal"},
  body:row?JSON.stringify(row):undefined,cache:"no-store",signal:AbortSignal.timeout(4500)});
 if(!res.ok)throw Error("Storage unavailable");
 return row?[]:res.json();
}
export const save=data;
export const list=()=>data();
const limits=new Map<string,number>();
export function throttle(req:Request,group:string,limit:number){
 const key=group+Math.floor(Date.now()/60000)+":"+createHash("sha256").update(req.headers.get("x-real-ip")??"local").digest("hex");
 if(limits.size>5000)limits.clear();
 const n=(limits.get(key)??0)+1;limits.set(key,n);return n>limit;
}
