import {createHash,randomBytes,timingSafeEqual} from "node:crypto";
import {change,emptyPilot,report,type Pilot,type Fields} from "@/lib/pilot";
import {pilotEnabled} from "@/lib/pilot-mode";
import {mkdirSync} from "node:fs";
export const runtime="nodejs";
const hash=(s:string)=>createHash("sha256").update(s).digest();
const respond=(payload:unknown,status=200)=>Response.json(payload,{status,headers:{"Cache-Control":"private, no-store"}});
export async function POST(req:Request){
 if(!pilotEnabled())return new Response(null,{status:404});
 const host=req.headers.get("host")||"";
 if(!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)||req.headers.get("origin")!=="http://"+host||
   req.headers.get("sec-fetch-site")==="cross-site"||req.headers.get("content-type")!=="application/json")return respond({error:"Local only"},403);
 const length=Number(req.headers.get("content-length"));
 if(!length||length>250000)return respond({error:"Invalid length"},400);
 const form=await req.json().catch(()=>null) as Fields;
 if(!form||typeof form!=="object"||Object.values(form).some(v=>typeof v!=="string"))return respond({error:"Invalid fields"},400);
 const sqlite=process.getBuiltinModule("node:sqlite") as typeof import("node:sqlite");
 mkdirSync(".pilot",{recursive:true,mode:0o700});
 const db=new sqlite.DatabaseSync(process.env.BM_PILOT_TEST==="1"?".pilot/qa-"+process.pid+".sqlite":".pilot/market.sqlite");
 try{
  db.exec("PRAGMA busy_timeout=3000; CREATE TABLE IF NOT EXISTS state_v1(id INTEGER PRIMARY KEY, body TEXT NOT NULL); CREATE TABLE IF NOT EXISTS logins_v1(digest TEXT PRIMARY KEY, merchant TEXT UNIQUE); BEGIN IMMEDIATE;");
  const auth=req.headers.get("authorization")||"";
  const key=auth.startsWith("Bearer ")?auth.slice(7):"";
  const admin=timingSafeEqual(hash(key),hash(process.env.BM_PILOT_OWNER!));
  const login=db.prepare("SELECT merchant FROM logins_v1 WHERE digest=?").get(hash(key).toString("hex"));
  const actor=admin?"admin":String(login?.merchant??"guest");
  if(actor==="guest"&&form.op!=="register")return respond({error:"Invalid access key"},401);
  const row=db.prepare("SELECT body FROM state_v1 WHERE id=1").get();
  const data:Pilot=row?JSON.parse(String(row.body)):emptyPilot();
  if(form.op!=="view"){
   const merchant=change(data,actor,form);
   db.prepare("INSERT OR REPLACE INTO state_v1 VALUES (1,?)").run(JSON.stringify(data));
   if(merchant){
    const token=randomBytes(32).toString("hex");
    db.prepare("INSERT INTO logins_v1 VALUES (?,?)").run(hash(token).toString("hex"),merchant);
    db.exec("COMMIT");return respond({token},201);
   }
  }
  db.exec("COMMIT");
  if(!admin){
   data.shops=data.shops.filter(s=>s.id===actor);
   data.items={[actor]:data.items[actor]??[]};data.delivery={[actor]:data.delivery[actor]??{}};
   data.leads=data.leads.filter(l=>l.merchant===actor);
   data.charges=data.charges.filter(c=>c.merchant===actor&&c.kind!=="expense");
   data.posts=data.posts.filter(p=>p.merchant===actor&&(p.kind==="ad"||p.state==="approved"));
  }
  return respond({data,admin,totals:report(data)})
 }catch(e){return respond({error:e instanceof Error&&e.message.length<128&&!/sqlite|database|file|SQL/i.test(e.message)?e.message:"Check your entries"},400)}
 finally{if(db.isTransaction)db.exec("ROLLBACK");db.close()}
}
