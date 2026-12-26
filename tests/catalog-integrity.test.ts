import {market} from "../src/lib/market";
import {existsSync} from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { PRODUCTS } from "../src/lib/catalog";
import { CATEGORY_IDS, USE_CASE_IDS } from "../src/lib/types";

test("catalog ids and slugs are unique and every category is represented", () => {
  const ids = new Set<string>();
  const slugs = new Set<string>();
  for (const product of PRODUCTS) {
    assert.equal(ids.has(product.id), false, "duplicate id: " + product.id);
    assert.equal(slugs.has(product.slug), false, "duplicate slug: " + product.slug);
    ids.add(product.id);
    slugs.add(product.slug);
    assert.ok(CATEGORY_IDS.includes(product.category));
    assert.ok(product.name.length > 0 && product.brand.length > 0);
    assert.ok(product.warrantyMonths === null || product.warrantyMonths > 0);
    for (const useCase of product.useCases) assert.ok(USE_CASE_IDS.includes(useCase));
  }
  for (const category of CATEGORY_IDS) assert.ok(PRODUCTS.some((product) => product.category === category), "missing category: " + category);
});

test("all parts have a photo and sourced prices by condition", () => {
  for (const product of PRODUCTS) {
    const price = product.price;
    assert.equal(price.currency, "MAD");
    assert.ok(existsSync("public/parts/"+product.id+".webp"));
    const offers=market[product.id];
    assert.ok(offers.length>0 && offers.every(o=>o.price>0 && new URL(o.url).hostname.endsWith(".ma")));
    for(const c of ["new","used"] as const) assert.equal(price[c==="new"?"newPrice":"usedPrice"],offers.find(o=>o.condition===c)?.price??null);
    assert.equal(price.priceType, "listing");
    assert.equal(price.sampleSize, offers.length);
    assert.equal(price.confidence, "low");
    assert.ok(Number.isFinite(Date.parse(price.lastChecked)));
    assert.ok(price.newPrice !== null || price.usedPrice !== null);
    if (price.newPrice !== null) assert.ok(price.newPrice > 0);
    if (price.usedPrice !== null) assert.ok(price.usedPrice > 0);
    for (const range of [price.newRange, price.usedRange]) {
      if (range) assert.ok(range[0] > 0 && range[1] >= range[0]);
    }
    for (const point of price.history) {
      assert.equal(point.kind, "demo-series");
      assert.ok(Number.isFinite(Date.parse(point.date)));
    }
  }
});
