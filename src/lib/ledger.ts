export const statuses=["qualified","confirmed","delivered","paid","cancelled","returned","expired","expense","agreement","campaign"] as const;
export type Entry={id:string;kind:string;shop:string;ref:string;amount:number;created:string;detail:string};
export function entry(input:Partial<Entry>,now=new Date()):Entry|null{
 const {kind,shop,ref,amount,detail=""}=input;
 if(!statuses.some(s=>s===kind)||!kind||typeof shop!=="string"||!/^([a-z0-9][a-z0-9. -]{0,70})$/i.test(shop)||typeof ref!=="string"||!/^[A-Z0-9][A-Z0-9_-]{2,49}$/.test(ref)||typeof amount!=="number"||!Number.isFinite(amount)||amount<0||amount>1e7||typeof detail!=="string"||detail.length>300)return null;
 if(["agreement","campaign"].includes(kind)&&!detail.trim())return null;
 const prefix=["expense","campaign","agreement"].includes(kind)?kind:"order";
 return {id:prefix+"-"+ref,kind,shop:shop.trim().toLowerCase(),ref,amount:Math.round(amount*100)/100,detail,created:now.toISOString()};
}
export function totals(list:Entry[]){
 const sum=(kind:string)=>list.reduce((a,v)=>a+(v.kind===kind?v.amount:0),0);
 const paid=sum("paid"),expenses=sum("expense");
 return {paid,expenses,net:Math.round((paid-expenses)*100)/100,pending:sum("delivered")};
}
export function csv(list:Entry[]){
 const columns=["created","kind","shop","ref","amount","detail"] as const;
 return [columns.join(","),...list.map(v=>columns.map(k=>{
  const s=String(v[k]);return '"'+(/^\s*[=+@-]/.test(s)?"'":"")+s.replaceAll('"','""')+'"';
 }).join(","))].join("\r\n");
}
