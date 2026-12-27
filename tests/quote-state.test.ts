import assert from "node:assert/strict";
import {test} from "node:test";
import {market} from "../src/lib/market";
import {applyQuote, mergeQuotes, type Quote} from "../src/lib/quote-state";

const now = Date.parse("2026-12-26T09:00:00Z");
const sample = Object.values(market).flat()[0];
const fresh: Quote = {url:sample.url, stock:"InStock", price:1475, liveAt:new Date(now).toISOString()};

test("Historical listings never promise stock on initial render",()=>{
  for (const offer of Object.values(market).flat()) {
    assert.equal(offer.stock, "Unknown");
    assert.ok(offer.price > 0);
  }
});

test("A late poll or a cold instance cannot erase newer verified prices",()=>{
  const earlier = {...fresh,price:1599,liveAt:new Date(now-60000).toISOString()};
  assert.deepEqual(mergeQuotes([fresh],[earlier],now),[fresh]);
  assert.deepEqual(mergeQuotes([fresh],[],now),[fresh]);
  assert.deepEqual(mergeQuotes([earlier],[fresh],now),[fresh]);
  assert.equal(applyQuote(sample,fresh).price,1475);
  assert.equal(applyQuote(sample,fresh).stock,"InStock");
  assert.equal(applyQuote(sample,{...fresh,url:"https://example.org/other"}).stock,"Unknown");
});

test("An expired or undated refresh falls back to the saved price and unknown stock",()=>{
  const rows=mergeQuotes([fresh],[{...fresh,liveAt:undefined}],now+21*60000);
  assert.deepEqual(rows,[]);
  const offer=applyQuote(sample,rows[0]);
  assert.equal(offer.stock,"Unknown");
  assert.equal(offer.liveAt,undefined);
  assert.equal(offer.price,sample.price);
});

test("sold-out shop refreshes cannot inflate a build above budget",async()=>{
  const {compareOffers}=await import("../src/lib/quote-state");
  const saved={...sample,stock:"Unknown" as const,price:599};
  const sold={...sample,stock:"OutOfStock" as const,price:1449,liveAt:new Date(now).toISOString()};
  const available={...sold,stock:"InStock" as const};
  assert.deepEqual([sold,saved].sort(compareOffers),[saved,sold]);
  assert.deepEqual([sold,saved,available].sort(compareOffers),[available,saved,sold]);
  assert.ok(compareOffers(saved,{...sold,price:550})<0);
});
