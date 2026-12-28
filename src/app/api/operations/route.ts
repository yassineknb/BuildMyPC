import {entry} from "@/lib/ledger";
import {role,save,list,configured,validRequest,throttle} from "@/lib/operations";
export const dynamic="force-dynamic";
async function handle(req:Request){
 if(throttle(req,"ops",40))return new Response(null,{status:429});
 const level=role(req);
 if(!level)return new Response(null,{status:configured?401:404});
 try{
  if(req.method==="POST"){
   if(level!=="owner"||!validRequest(req,4096))return new Response(null,{status:403});
   const row=entry((await req.json().catch(()=>null))??{});
   if(!row)return new Response(null,{status:400});
   if(["paid","delivered","confirmed"].includes(row.kind)){
    const rows=await list();
    if(!rows.some(x=>x.kind==="agreement"&&x.shop===row.shop&&x.detail.trim()))return new Response(null,{status:409});
   }
   await save(row,true);
  }
  const records=await list();
  return Response.json({level,records:level==="owner"?records:records.filter(r=>!["inquiry","agreement"].includes(r.kind)).map(r=>({...r,detail:""}))},{headers:{"Cache-Control":"private, no-store"}});
 }catch{return new Response(null,{status:503})}
}
export {handle as GET,handle as POST};
