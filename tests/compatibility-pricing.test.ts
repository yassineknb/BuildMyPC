import assert from "node:assert/strict";
import { test } from "node:test";
import { analyzeCompatibility, calculatePower, recommendedPsu } from "../src/lib/compatibility";
import { computePricing, effectivePrice, priceRangeForSelection, totalPriceRange } from "../src/lib/pricing";
import { preferredCondition, resolveAvailableCondition } from "../src/lib/conditions";
import { fixtureComponents, fixtureParts, must, selection } from "./helpers";

test("a coherent AM4/Intel fixture has no blocking errors", () => {
  const result = analyzeCompatibility(fixtureParts());
  assert.notEqual(result.status, "incompatible");
  assert.equal(result.score, 100 - result.issues.filter((item) => item.severity === "warning").length * 6);
  assert.equal(result.issues.some((item) => item.severity === "error"), false);
});

test("socket mismatch is reported as a blocking error", () => {
  const parts = { ...fixtureParts(), motherboard: must("mb-b650m") };
  const result = analyzeCompatibility(parts);
  assert.equal(result.status, "incompatible");
  assert.ok(result.issues.some((item) => item.code === "socket_mismatch" && item.severity === "error"));
});

test("missing parts yield the insufficient status and info issues", () => {
  const result = analyzeCompatibility({ cpu: must("cpu-i5-12400f") });
  assert.equal(result.status, "insufficient");
  assert.ok(result.issues.some((item) => item.code === "missing_component"));
});

test("a 16-pin GPU on a non-native PSU warns about the required adapter", () => {
  const parts = { ...fixtureParts(), gpu: must("gpu-rtx-4070-super") };
  const result = analyzeCompatibility(parts);
  assert.ok(result.issues.some((issue) => issue.code === "psu_adapter_required" && issue.severity === "warning"));
  assert.equal(result.issues.some((issue) => issue.code === "psu_connector_missing"), false);
});

test("CPU memory support is checked against the motherboard memory type", () => {
  const parts = { ...fixtureParts(), cpu: must("cpu-r5-5600"), motherboard: must("mb-b650m") };
  const result = analyzeCompatibility(parts);
  assert.ok(result.issues.some((issue) => issue.code === "cpu_memory_mismatch" && issue.severity === "error"));
});

test("hybrid preferences use used parts only where intended and fall back honestly", () => {
  assert.equal(preferredCondition("gpu", "hybrid"), "used");
  assert.equal(preferredCondition("cpu", "hybrid"), "used");
  assert.equal(preferredCondition("cooler", "hybrid"), "new");
  assert.equal(preferredCondition("gpu", "new"), "new");
  assert.equal(preferredCondition("gpu", "used"), "used");
  const gpu = must("gpu-rtx-4060");
  const usedMissing = { [gpu.id]: { productId: gpu.id, usedPrice: null, newPrice: 4000, status: "pending" as const, verifiedAt: "2026-01-01" } };
  assert.equal(resolveAvailableCondition(gpu, "used", usedMissing), "new");
});

test("power estimate and PSU recommendation follow the documented headroom", () => {
  const parts = fixtureParts();
  const load = calculatePower(parts);
  assert.ok(load > 0);
  assert.ok(recommendedPsu(parts) >= load * 1.55 - 50);
  assert.ok((recommendedPsu(parts) as number) % 50 === 0);
});

test("pricing sums known prices and respects local overrides", () => {
  const components = fixtureComponents();
  const baseline = computePricing(components, "new", {}, 20000);
  const manual = Object.values(components).reduce((sum, item) => sum + (effectivePrice(must(item.productId), "new") ?? 0), 0);
  assert.equal(baseline.total, manual);
  assert.equal(baseline.knownPrices, 8);
  assert.equal(baseline.totalSlots, 8);
  const withOptional = { ...components, fans: selection("fans-p12-3") };
  const optionalPricing = computePricing(withOptional, "new", {}, 20000);
  assert.equal(optionalPricing.totalSlots, 9);
  assert.equal(optionalPricing.knownPrices, 9);
  assert.equal(baseline.confidence, "low");
  assert.equal(baseline.budgetUsage, Math.round((manual / 20000) * 100));

  const override = { [components.gpu.productId]: { productId: components.gpu.productId, newPrice: 9999, usedPrice: 7000, verifiedAt: "2026-02-01", status: "verified" as const } };
  const withOverride = computePricing(components, "new", override, 20000);
  assert.equal(withOverride.total, manual - (effectivePrice(must(components.gpu.productId), "new") ?? 0) + 9999);
  assert.equal(effectivePrice(must(components.gpu.productId), "new", override), 9999);
  assert.equal(effectivePrice(must(components.gpu.productId), "used", override), 7000);
});

test("used mode applies used prices and never invents a negative saving", () => {
  const components = fixtureComponents();
  const result = computePricing(components, "used");
  assert.ok(result.usedTotal > 0);
  assert.ok(result.savingsVsNew >= 0);
});

test("price ranges are complete for a full fixture and incomplete when a slot is empty", () => {
  const range = totalPriceRange(fixtureComponents());
  assert.equal(range.complete, true);
  assert.ok(range.min !== null && range.max !== null && range.max >= range.min);
  const gpuRange = priceRangeForSelection(selection("gpu-rtx-4060"), {});
  assert.ok(gpuRange !== null);
  assert.equal(gpuRange[0], must("gpu-rtx-4060").price.newRange?.[0]);
});