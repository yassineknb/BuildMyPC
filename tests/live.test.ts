import {test} from "node:test";
import assert from "node:assert/strict";
import {guidesFor} from "../src/lib/guides/translations";
import {readOffer} from "../src/lib/offer-parser";
import {mergeQuotes} from "../src/lib/quote-state";
import {market,lastChecks} from "../src/lib/market";
test("All six guides have complete English, Arabic and French article text",()=>{
const fr=guidesFor("fr");assert.equal(fr.length,6);
for(const l of ["ar","en"])guidesFor(l).forEach((g,i)=>{
 assert.notEqual(g.title,fr[i].title);
 g.sections.forEach((s,j)=>{assert.ok(s.heading);assert.equal(s.body.length,fr[i].sections[j].body.length);assert.ok([...s.body,...s.bullets??[]].every(Boolean))})
})
});
for(const state of ["new","used"])test("validate merchant prices for "+state,()=>{
 const item=Object.values(market).flat().find(o=>o.condition===state)!;
 const html='<h1>'+item.title+'</h1><meta property="product:price:amount" content="'+item.price+'"><meta property="product:price:currency" content="MAD">https://schema.org/InStock';
 assert.equal(readOffer(html,item)?.price,item.price);
 assert.equal(readOffer(html.replace("MAD","EUR"),item),null);
 assert.equal(readOffer(html.replace(item.title,"store home"),item),null);
 assert.equal(readOffer(html.replace('content="'+item.price+'"','content="1"'),item),null);
});

test("seller notice requires both the exact URL and title and never promises stock",()=>{
 const item=market["cpu-i3-14100f"][0];
 const html='<h1>Shop notice</h1><meta property="og:title" content="'+item.title+' - Maroc"><meta property="og:url" content="'+item.url+'"><meta property="product:price:amount" content="1700"><meta property="product:price:currency" content="MAD">https://schema.org/InStock';
 assert.deepEqual(readOffer(html,item),{price:1700,stock:"Unknown"});
 assert.equal(readOffer(html.replace(item.url,item.url+"other"),item),null);
 assert.equal(readOffer(html.replace(item.title,"different version"),item),null);
});

test("imported seller checks expire based on collection time, including after a cold start",()=>{
 const offers=Object.values(market).flat();
 for(const row of lastChecks){
  assert.equal(offers.find(o=>o.url===row.url)?.stock,"Unknown");
  const when=Date.parse(row.liveAt);
  assert.deepEqual(mergeQuotes([], [row],when+19*60000),[row]);
  assert.deepEqual(mergeQuotes([], [row],when+21*60000),[]);
 }
});
