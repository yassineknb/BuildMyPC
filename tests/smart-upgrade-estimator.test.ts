import assert from "node:assert/strict";
import { test } from "node:test";
import { generateSmartBuilds } from "../src/lib/smart-build";
import type { SmartBuildInput } from "../src/lib/smart-build";
import { createUpgradePlan } from "../src/lib/upgrade-advisor";
import { estimatePcValue, ageFactor } from "../src/lib/estimator";
import { analyzeCompatibility } from "../src/lib/compatibility";
import { resolveParts } from "../src/lib/pricing";
import { fixtureComponents, fixtureParts } from "./helpers";

const input: SmartBuildInput = { budget: 18000, useCase: "gaming-1440p", mode: "hybrid", cpuBrand: "any", gpuBrand: "any", resolution: "1440p", includePeripherals: false };

test("smart build is deterministic and returns at most three configurations", () => {
  const first = generateSmartBuilds(input);
  const second = generateSmartBuilds(input);
  assert.equal(JSON.stringify(first), JSON.stringify(second));
  assert.ok(first.configs.length <= 3);
  for (const config of first.configs) {
    assert.ok(config.components.cpu && config.components.gpu && config.components.motherboard && config.components.psu);
    assert.ok(config.total <= input.budget);
    assert.notEqual(analyzeCompatibility(resolveParts(config.components)).status, "incompatible");
  }
});

test("hybrid mode keeps new parts for non-critical categories", () => {
  const result = generateSmartBuilds({ ...input, budget: 25000, mode: "hybrid" });
  const config = result.configs[0];
  assert.ok(config);
  assert.equal(config.components.cooler?.condition, "new");
  assert.equal(config.components.case?.condition, "new");
});

test("insufficient budget is reported instead of inventing a build", () => {
  const result = generateSmartBuilds({ ...input, budget: 1000 });
  assert.equal(result.configs.length, 0);
  assert.equal(result.limited, true);
  assert.ok(result.minimumBudget !== null && result.minimumBudget > 1000);
});

test("upgrade plan spends within budget and only proposes compatible parts", () => {
  const plan = createUpgradePlan({ components: fixtureComponents(), budget: 12000, useCase: "gaming-1080p", mode: "new" });
  assert.ok(plan.totalCost <= 12000);
  assert.ok(plan.remaining >= 0);
  assert.ok(plan.suggestions.length <= 3);
  assert.ok(plan.projectedScore >= plan.currentScore);
  for (const suggestion of plan.suggestions) {
    assert.ok(suggestion.cost > 0);
    assert.notEqual(analyzeCompatibility({ ...fixtureParts(), [suggestion.category]: suggestion.product }).status, "incompatible");
  }
});

test("upgrade plan with no budget never over-allocates", () => {
  const plan = createUpgradePlan({ components: fixtureComponents(), budget: 500, useCase: "gaming-1080p", mode: "new" });
  assert.equal(plan.suggestions.length, 0);
  assert.equal(plan.totalCost, 0);
  assert.equal(plan.remaining, 500);
});

test("estimator applies age and condition factors with a bounded range", () => {
  assert.equal(ageFactor(0), 1);
  assert.equal(ageFactor(2), 0.82);
  assert.equal(ageFactor(5), 0.52);
  assert.equal(ageFactor(99), 0.52);
  const fresh = estimatePcValue(fixtureComponents(), 0, "excellent");
  const old = estimatePcValue(fixtureComponents(), 4, "fair");
  assert.ok(fresh.covered > 0 && fresh.covered <= 8);
  assert.ok(fresh.low > 0 && fresh.high >= fresh.low);
  assert.equal(fresh.base, old.base);
  assert.ok(old.low < fresh.low);
  assert.equal(old.lines.length, fresh.lines.length);
  assert.equal(fresh.ageFactor, 1);
  assert.equal(fresh.gradeFactor, 1);
});

test("estimator never substitutes a new price when no used reference exists", () => {
  const result = estimatePcValue(
    { gpu: { productId: "gpu-rtx-4060", condition: "used" } },
    0,
    "excellent",
    { "gpu-rtx-4060": { productId: "gpu-rtx-4060", newPrice: 5000, usedPrice: null, status: "pending", verifiedAt: "2026-01-01" } },
  );
  assert.equal(result.covered, 0);
  assert.equal(result.lines.length, 0);
  assert.equal(result.low, 0);
  assert.equal(result.high, 0);
  assert.equal(result.total, 1);
});