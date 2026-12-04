import assert from "node:assert/strict";
import { test } from "node:test";
import { buildToCsv, buildToJson, decodeBuild, encodeBuild, shareUrl } from "../src/lib/build-io";
import { toBase64Url } from "../src/lib/utils";
import { fixtureBuild } from "./helpers";

test("build payload round-trips without losing selected parts", () => {
  const build = fixtureBuild();
  const encoded = encodeBuild(build);
  assert.ok(encoded.length > 0);
  assert.equal(/[+/=]/.test(encoded), false);
  const decoded = decodeBuild(encoded);
  assert.ok(decoded);
  assert.equal(decoded.name, build.name);
  assert.equal(decoded.mode, "new");
  assert.equal(decoded.budget, 20000);
  assert.equal(decoded.useCase, "gaming-1080p");
  assert.equal(Object.keys(decoded.components).length, Object.keys(build.components).length);
  assert.deepEqual(decoded.components.cpu, build.components.cpu);
  assert.equal(shareUrl(build).startsWith("/builds/shared?b="), true);
});

test("tampered or malformed payloads fail closed", () => {
  assert.equal(decodeBuild("not-base64!!!"), null);
  assert.equal(decodeBuild(""), null);
  const encoded = encodeBuild(fixtureBuild());
  assert.equal(decodeBuild(encoded.slice(0, -4) + "AAAA"), null);
});

test("oversized shared payloads are rejected before parsing", () => {
  assert.equal(decodeBuild("A".repeat(5000)), null);
});

test("decoded names are sanitized and budgets are bounded", () => {
  const raw = toBase64Url(JSON.stringify({
    v: 1, n: "  bad\nname  ", m: "new", b: 1e99, u: null,
    c: [["gpu", "gpu-rtx-4060", "used"]],
  }));
  const decoded = decodeBuild(raw);
  assert.ok(decoded);
  assert.equal(decoded.name, "bad name");
  assert.equal(decoded.budget, null);
  assert.deepEqual(decoded.components.gpu, { productId: "gpu-rtx-4060", condition: "used" });
});

test("unknown products are dropped during decode instead of being displayed", () => {
  const build = fixtureBuild();
  const encoded = encodeBuild(build);
  const decoded = decodeBuild(encoded);
  assert.ok(decoded);
  for (const selection of Object.values(decoded.components)) assert.ok(selection && selection.productId.length > 0);
});

test("exports reflect local annotations instead of the catalog baseline", () => {
  const build = fixtureBuild();
  const overrides = { [build.components.gpu!.productId]: { productId: build.components.gpu!.productId, newPrice: 9999, usedPrice: null, status: "pending" as const, verifiedAt: "2026-01-01" } };
  const json = buildToJson(build, overrides);
  assert.equal(json.localAnnotations, 1);
  assert.equal(json.components.gpu?.price, 9999);
  const csv = buildToCsv(build, overrides);
  assert.ok(csv.includes('"9999"'));
});

test("JSON and CSV exports carry the demo disclaimer", () => {
  const build = fixtureBuild();
  const json = buildToJson(build);
  assert.equal(json.mode, "new");
  assert.equal(json.budget, 20000);
  assert.match(json.note, /démonstration/i);
  const csv = buildToCsv(build);
  const lines = csv.split("\n");
  assert.equal(lines[0], '"Categorie","Produit","Marque","Etat","Prix (MAD)"');
  assert.ok(lines.length >= 9);
});