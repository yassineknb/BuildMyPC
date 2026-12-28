import {activity,configured,save,throttle,validRequest} from "@/lib/operations";
export async function POST(req:Request){
 if(!configured)return new Response(null,{status:404});
 if(!validRequest(req,4096)||throttle(req,"partner",4))return new Response(null,{status:429});
 const v=await req.json().catch(()=>null);
 const keys=["store","contact","city","email","phone","site","interest","categories"];
 if(!v||v.fax||v.consent!==true||keys.some(k=>typeof v[k]!=="string"||!v[k].trim()||v[k].length>150||/[\r\n]/.test(v[k]))||
 !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)||!/^\+?[0-9 ()-]{8,22}$/.test(v.phone)||!/^https?:\/\/[^\s/]+\.[^\s/]+/i.test(v.site))return new Response(null,{status:400});
 try{
  const row=activity("inquiry",v.store,"",keys.slice(1).map(k=>k+" = "+v[k]).join(" · "));
  await save(row);
  return new Response(null,{status:201});
 }catch{return new Response(null,{status:503})}
}
