import {createHmac,timingSafeEqual} from "node:crypto";

// No provider or checkout is active. Adapters own provider-specific signatures.
export type Invoice={id:string;merchant:string;minor:number;currency:"MAD";state:"pending"|"paid"|"refunded"|"cancelled";events:string[]};
export type BillingEvent={id:string;invoice:string;minor:number;currency:"MAD";kind:"paid"|"refunded"|"cancelled"};
export interface PaymentProvider {
 hostedCheckout(invoice:Invoice):Promise<URL>;
 verify(body:string,headers:Headers):Promise<BillingEvent>;
 refund(invoice:Invoice):Promise<string>;
 cancelSubscription(id:string):Promise<string>;
}
export const liveProvider:PaymentProvider|null=null;
export const pro={enabled:false,features:["lighting","airflow","performance","optimization","collections","exports","reducedAds"]} as const;
export function applyEvent(invoice:Invoice,event:BillingEvent){
 if(event.invoice!==invoice.id||event.minor!==invoice.minor||invoice.minor<=0||!Number.isSafeInteger(invoice.minor)||event.currency!=="MAD"||!event.id)throw Error("Invoice mismatch");
 if(invoice.events.includes(event.id))return invoice;
 const allowed=invoice.state==="pending"?["paid","cancelled"]:invoice.state==="paid"?["refunded"]:[];
 if(!allowed.includes(event.kind))throw Error("Invalid status change");
 return {...invoice,state:event.kind,events:[...invoice.events,event.id]};
}
// Test protocol only. Use the selected provider's documented verifier in production.
export function verifyTestEvent(raw:string,timestamp:string,signature:string,secret:string,now=Date.now()):BillingEvent{
 if(secret.length<32||!/^\d{10}$/.test(timestamp)||Math.abs(now-Number(timestamp)*1000)>300000||
 !/^[0-9a-f]{64}$/.test(signature)||raw.length>4096)throw Error("Invalid callback");
 const mac=createHmac("sha256",secret).update(timestamp+"."+raw).digest();
 if(!timingSafeEqual(mac,Buffer.from(signature,"hex")))throw Error("Invalid signature");
 const body=JSON.parse(raw);
 if(!body||Object.keys(body).length!==5||typeof body.id!=="string"||!body.id||typeof body.invoice!=="string"||!body.invoice||body.currency!=="MAD"||!Number.isSafeInteger(body.minor)||body.minor<=0||!["paid","refunded","cancelled"].includes(body.kind))throw Error("Invalid callback fields");
 return body;
}
