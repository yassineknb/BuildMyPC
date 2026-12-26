import assert from "node:assert/strict";
import { test } from "node:test";
import { matchCatalogOffer } from "../src/lib/conditions";
import { PRODUCTS } from "../src/lib/catalog";

const base = PRODUCTS[0];
const part = { ...base, price: { ...base.price, newPrice: 1500, usedPrice: 950 } };
const offers = [
  { condition: "new", stock: "InStock" },
  { condition: "used", stock: "Unknown" },
] as const;

test("Used shows the used price even when the build prefers new", () => {
  const result = matchCatalogOffer(part, "new", "used", {}, 0, false, offers);
  assert.equal(result?.condition, "used");
  assert.equal(result?.price, 950);
  assert.equal(result?.stocked, false);
});

test("A budget can select used in All but never silently replace New", () => {
  assert.equal(matchCatalogOffer(part, "new", "all", {}, 950, false, offers)?.condition, "used");
  assert.equal(matchCatalogOffer(part, "new", "new", {}, 950, false, offers), null);
  assert.equal(matchCatalogOffer(part, "new", "all", {}, 949, false, offers), null);
});

test("New stock cannot make a used price appear available", () => {
  assert.equal(matchCatalogOffer(part, "used", "used", {}, 0, true, offers), null);
  assert.equal(matchCatalogOffer(part, "used", "all", {}, 950, true, offers), null);
  assert.equal(matchCatalogOffer(part, "used", "all", {}, 1500, true, offers)?.condition, "new");
});
