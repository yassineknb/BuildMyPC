import {test} from "node:test";
import assert from "node:assert/strict";
import {listingUrl,referralTag} from "../src/lib/commerce";
import {quoteKey,getReference} from "../src/lib/quote-reference";
import {matchesPart} from "../src/lib/search-parts";
import {makePartsList} from "../src/lib/build-view";
import {fixtureComponents} from "./helpers";

test("part search handles Arabic numerals, spacing, dashes and reordered words",()=>{
 for(const query of ["RTX4060","4060 rtx","RTX-٤٠٦٠","nvidia 4060"])assert.ok(matchesPart("NVIDIA GeForce RTX 4060",query));
 assert.ok(!matchesPart("NVIDIA RTX 4060","4080"));
});
test("referral codes apply only to approved shop hosts and preserve product parameters",()=>{
 const deals={"shop.ma":{parameter:"partner",code:"pilot-test"}};
 const url="https://www.shop.ma/item?sku=42#details";
 assert.equal(referralTag(url),null);
 const result=new URL(listingUrl(url,deals));
 assert.equal(result.searchParams.get("partner"),"pilot-test");
 assert.equal(result.searchParams.get("sku"),"42");
 assert.equal(result.hash,"#details");
 assert.equal(referralTag("https://shop.ma.example.org/item",deals),null);
 assert.equal(referralTag("https://shop.ma/item?partner=existing",deals),null);
 assert.equal(referralTag("https://shop.ma/item",{"shop.ma":{parameter:"utm_source",code:"bad"}}),null);
});
test("reopening a quote in one tab preserves its reference without mixing sellers or parts",()=>{
 const contents=new Map<string,string>();
 const tab={getItem:(key:string)=>contents.get(key)??null,setItem:(key:string,v:string)=>{contents.set(key,v)}};
 const rows=makePartsList(fixtureComponents());
 const key=quoteKey("pc",rows,"store",false);
 const ref=getReference(key,tab);
 assert.match(ref,/^BM-[0-9A-F]{8}$/);
 assert.equal(getReference(key,tab),ref);
 assert.notEqual(key,quoteKey("pc",rows,"other",false));
 assert.notEqual(key,quoteKey("pc",rows,"store",true));
 assert.notEqual(key,quoteKey("pc",rows.slice(1),"store",false));
 contents.set(key,"broken");
 assert.match(getReference(key,tab),/^BM-[0-9A-F]{8}$/);
});
