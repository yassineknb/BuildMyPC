import {test} from "node:test";
import assert from "node:assert/strict";
import {plan,storeChoices,wa,listingUrl} from "../src/lib/commerce";
import {makePartsList} from "../src/lib/build-view";
import {fixtureComponents} from "./helpers";
import {market} from "../src/lib/market";
import {existsSync} from "node:fs";

test("quote comparisons count one listing per selected part and exclude sold-out or wrong-condition offers",()=>{
 const rows=makePartsList(fixtureComponents()).slice(0,2);
 const id=rows[0].product.id;
 const sample={...market[id][0],condition:rows[0].condition,stock:"InStock" as const,price:500,url:"https://a.ma/1"};
 const offers={[id]:[sample,{...sample,price:400,url:"https://a.ma/2"},{...sample,price:100,stock:"OutOfStock" as const},{...sample,condition:sample.condition==="new"?"used" as const:"new" as const,price:5},{...sample,price:300,url:"https://b.ma/1",stock:"Unknown" as const}]};
 assert.equal(plan(rows,offers).total,400);
 assert.equal(plan(rows,offers).matched,1);
 assert.equal(plan(rows,offers,"b.ma",true).matched,0);
 assert.equal(storeChoices(rows,offers,false)[0].host,"a.ma");
 assert.equal(plan(rows,offers,"b.ma").total,300);
});
test("referrals preserve destination and quote drafts survive Arabic and punctuation",()=>{
 const link=new URL(listingUrl("https://shop.ma/p?sku=42#offers"));
 assert.equal(link.hostname,"shop.ma");
 assert.equal(link.searchParams.get("sku"),"42");
 assert.equal(link.searchParams.get("utm_source"),"buildmypc");
 const text="عرض سعر\nCPU & RAM #2";
 assert.equal(new URL(wa("212774354195",text)).searchParams.get("text"),text);
});
test("retired noncommercial model is not served",()=>{
 for(const folder of ["public/models","public/models/fast"])
  assert.equal(existsSync(folder+"/ram-16-ddr4.glb"),false);
});
