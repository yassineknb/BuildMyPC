import {test} from "node:test";
import assert from "node:assert/strict";
import {market, soldOut} from "../src/lib/market";
import {recordChecks, targetOffer} from "../src/lib/price-watch";
import {generateSmartBuilds} from "../src/lib/smart-build";

test("history keeps real observations separate by seller and replaces a same-day check",()=>{
 const a=market["cpu-i3-14100f"][0];
 const row={...a,liveAt:"2026-12-04T11:00:00Z"};
 const history=recordChecks({},[row,{...row,price:1000,liveAt:"2026-12-04T12:00:00Z"},row,{...row,price:995,liveAt:"2026-12-05T11:00:00Z"},a]);
 assert.deepEqual(history[a.url].map(p=>p.price),[1000,995]);
});
test("alerts require matching condition, target, fresh timestamp and confirmed stock",()=>{
 const now=Date.now(),id="cpu-i3-14100f";
 const row={...market[id][0],condition:"new" as const,stock:"InStock" as const,price:1000,liveAt:new Date(now).toISOString()};
 const watch={id,condition:row.condition,target:1000};
 assert.equal(targetOffer(watch,[row],now),row);
 for(const stock of ["Unknown","OutOfStock","Order"] as const)assert.equal(targetOffer(watch,[{...row,stock}],now),undefined);
 assert.equal(targetOffer(watch,[{...row,condition:"used"}],now),undefined);
 assert.equal(targetOffer(watch,[row],now+1200001),undefined);
 assert.equal(targetOffer(watch,[{...row,price:1100}],now),undefined);
});
test("automatic builds never pick a confirmed sellout",()=>{
 const suggest=()=>generateSmartBuilds({budget:15000,useCase:"gaming-1080p",resolution:"1080p",mode:"new",gpuBrand:"any",cpuBrand:"any",includePeripherals:false}).configs;
 const id=suggest()[0].components.gpu!.productId;
 const saved=market[id];
 try{
   market[id]=saved.map(o=>({...o,stock:"OutOfStock"}));
   assert.ok(soldOut(id,"new"));
   const options=suggest();
   assert.ok(options.length);
   for(const c of options)assert.notEqual(c.components.gpu?.productId,id);
 } finally {market[id]=saved}
});
