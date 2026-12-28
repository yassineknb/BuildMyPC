import {test} from "node:test";
import assert from "node:assert/strict";
import {readOffer} from "../src/lib/offer-parser";
import {market} from "../src/lib/market";
import {plan} from "../src/lib/commerce";
import {fixtureComponents} from "./helpers";
import {makePartsList} from "../src/lib/build-view";
test("structured merchant data validates the exact product, URL and currency",()=>{
 const item=Object.values(market).flat()[0];
 const html='<h1>'+item.title+'</h1><script type="application/ld+json">'+JSON.stringify({"@type":"Product",name:item.title,offers:{"@type":"Offer",priceCurrency:"MAD",price:item.price,availability:"https://schema.org/InStock",url:item.url}})+'</script>';
 assert.equal(readOffer(html,item)?.stock,"InStock");
 assert.equal(readOffer(html.replace(item.url,"https://example.org/"),item),null);
 assert.equal(readOffer(html.replace('"MAD"','"USD"'),item),null);
});
test("optional price-first ranking preserves stock filters",()=>{
 const rows=makePartsList(fixtureComponents()).slice(0,1),id=rows[0].product.id;
 const o={...market[id][0],condition:rows[0].condition};
 const offers={[id]:[{...o,stock:"InStock" as const,price:700},{...o,stock:"Unknown" as const,price:500}]};
 assert.equal(plan(rows,offers,"",false,true).total,500);
 assert.equal(plan(rows,offers,"",true,true).total,700);
})
