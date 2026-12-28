import {test} from "node:test";
import assert from "node:assert/strict";
import {createHmac,randomBytes} from "node:crypto";
import {basket,change,emptyPilot,header,importOffers,report} from "../src/lib/pilot";
import {landed,rankReplies,validReply,verifiedDrop,energyCost,moroccoDay,type Reply} from "../src/lib/morocco";
import {market} from "../src/lib/market";
import {targetOffer} from "../src/lib/price-watch";
import {applyEvent,liveProvider,pro,verifyTestEvent,type Invoice} from "../src/lib/billing";
import {intent,recommend} from "../src/lib/local-advisor";
import {langUrls,moroccoGuides} from "../src/lib/morocco-guides";

test("P1 compare delivered total and keep declined and expired offers out of first place",()=>{
 const r:Reply={id:"test",shop:"test.invalid",parts:7000,assembly:130,shipping:45,warranty:"",until:"2030-01-10",status:"received",ref:"BM-1234ABCD",collection:false,city:"Rabat"};
 assert.equal(landed(r),7175);assert.ok(!validReply({...r,collection:true}));assert.ok(!validReply({...r,shipping:-1}));
 assert.equal(rankReplies([{...r,parts:3000,until:"2020-01-01"},{...r,parts:4000,status:"declined"},r],"2030-01-10")[0],r);
 assert.equal(moroccoDay(new Date("2025-01-01T23:15:00Z")),"2025-01-02");
});
const csv=header+'\ncpu-i5-12400f,new,1440,available,"12 months, shop",https://unit.invalid/cpu';
function pilot(){
 const db=emptyPilot(),merchant=change(db,"guest",{op:"register",name:"Unit fixture",city:"Salé",domain:"unit.invalid"})!;
 const run=(v:Record<string,string>,actor="admin")=>change(db,actor,{merchant,...v});
 assert.throws(()=>run({op:"feed",authorized:"on",csv},merchant));
 run({op:"terms",checked:"on",tier:"Starter",fee:"20",rate:"2.5",state:"verified"});
 return {db,merchant,run};
}
test("P1 approved imports require explicit authorization and exact model IDs, unique rows and shop domain",()=>{
 const {db,merchant,run}=pilot();
 assert.throws(()=>run({op:"feed",csv},merchant));
 run({op:"feed",csv,authorized:"on"},merchant);
 assert.equal(db.items[merchant][0].warranty,"12 months, shop");
 for(const bad of [csv.replace("unit.invalid","other.invalid"),csv.replace("12400f","x"),csv+"\n"+csv.split("\n")[1]])assert.throws(()=>importOffers(bad,"unit.invalid"));
 const ids=["cpu-i5-12400f"];
 assert.equal(basket(db,ids,"Rabat").length,0);
 run({op:"delivery",city:"Rabat",amount:"35"},merchant);
 assert.equal(basket(db,ids,"Rabat")[0].total,1475);
 assert.equal(basket(db,ids,"Rabat","new",Date.now()+86400001).length,0);
 assert.equal(basket(db,[...ids,"gpu-rtx-4060"],"Rabat").length,0);
});
test("P2 consent, duplicate protection, disputes, commission snapshot, refunds",()=>{
 const {db,merchant,run}=pilot();
 const lead={op:"lead",reference:"BM-12345678",city:"Rabat",parts:"cpu-i5-12400f",budget:"3000"};
 assert.throws(()=>run(lead));run({...lead,consent:"on"});
 assert.throws(()=>run({...lead,consent:"on",reference:"BM-ABABABAB"}));
 const id=db.leads[0].id;
 run({op:"reply",parts:"2000",delivery:"40",assembly:"0",until:"2099-01-01",warranty:"shop",id},merchant);
 run({op:"stage",id,stage:"disputed"},merchant);
 assert.throws(()=>run({op:"stage",id,stage:"qualified",checked:"on"},merchant));
 run({op:"stage",id,stage:"qualified",checked:"on"});
 run({op:"sale",id,amount:"2000",checked:"on"});
 const bill=db.charges[0];assert.equal(bill.amount,50);
 assert.throws(()=>run({op:"settle",state:"paid",id:bill.id}));
 run({op:"settle",state:"confirmed",id:bill.id});assert.equal(report(db).due,70);
 run({op:"settle",state:"paid",id:bill.id});assert.equal(report(db).net,50);
 run({op:"settle",state:"refunded",id:bill.id});assert.equal(report(db).net,0);
});
test("P2 alerts require fresh in-stock observations at the same seller",()=>{
 const now=Date.now(),o={...market["cpu-i5-12400f"][0],price:1200,liveAt:new Date(now).toISOString(),stock:"InStock" as const};
 const prior=[{at:new Date(now-86400000).toISOString(),price:1300}];
 assert.equal(verifiedDrop(o,prior,now)?.saving,100);
 assert.equal(verifiedDrop(o,prior,now+1300000),null);
 assert.ok(targetOffer({id:"cpu-i5-12400f",condition:"new",target:10,stockOnly:true},[o],now));
});
test("P3 campaign cap and moderation, independent suggested plans",()=>{
 const {db,merchant,run}=pilot();
 run({op:"feed",csv,authorized:"on"},merchant);
 run({op:"post",kind:"ad",budget:"1",cost:"1",text:"test",product:"cpu-i5-12400f"},merchant);
 const id=db.posts[0].id;
 assert.throws(()=>run({op:"moderate",state:"approved",id},merchant));
 assert.throws(()=>run({op:"event",event:"view",id}));run({op:"moderate",state:"approved",id});
 run({op:"event",event:"view",id});run({op:"event",event:"click",id});assert.throws(()=>run({op:"event",event:"click",id}));
 run({op:"pricing",tier:"Starter",amount:"220"});run({op:"charge",kind:"subscription",ref:"fixture",note:"unit test"});
 assert.equal(db.charges[0].amount,220);assert.equal(report(db).gross,0);
});
test("P3 local planner understands four languages and checks actual catalog builds",()=>{
 for(const raw of ["بغيت نبرمج بـ ١٢٠٠٠ درهم","programmation 12 000 DH","برمجة 12000","coding 12k"]) {
  assert.equal(intent(raw).budget,12000);assert.equal(intent(raw).useCase,"programming")
 }
 const result=recommend(15000,"gaming-1080p",false);
 assert.ok(result&&result.total<=15000&&result.check.status!=="incompatible"&&result.rows.length>=8);
 assert.equal(recommend(1000,"office",false),null);
 assert.deepEqual(energyCost(250,4,1.5),{cost:45,kwh:30});assert.equal(energyCost(100,30,1),null);
 assert.equal(new Set(moroccoGuides.map(g=>g[0])).size,moroccoGuides.length);assert.equal(Object.keys(langUrls).length,4);
});
test("P4 test-only signatures, replay protection and refunds, no active checkout",()=>{
 assert.equal(liveProvider,null);assert.equal(pro.enabled,false);
 const key=randomBytes(32).toString("hex"),time=Math.floor(Date.now()/1000).toString();
 const raw=JSON.stringify({id:"test",invoice:"unit",minor:15000,currency:"MAD",kind:"paid"});
 const sign=createHmac("sha256",key).update(time+"."+raw).digest("hex");
 const event=verifyTestEvent(raw,time,sign,key);
 assert.throws(()=>verifyTestEvent(raw+" ",time,sign,key));
 assert.throws(()=>verifyTestEvent(raw,time,sign,key,Date.now()+500000));
 const invoice:Invoice={id:"unit",minor:15000,merchant:"fixture",currency:"MAD",state:"pending",events:[]};
 const paid=applyEvent(invoice,event);assert.equal(applyEvent(paid,event),paid);
 assert.equal(applyEvent(paid,{...event,id:"refund",kind:"refunded"}).state,"refunded");
 assert.throws(()=>applyEvent(invoice,{...event,minor:1}));
});
