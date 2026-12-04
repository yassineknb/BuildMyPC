import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeOverrides, normalizeWorkspace, safeWorkspaceStorage } from "../src/lib/workspace-state";
import { fixtureBuild } from "./helpers";

test("workspace normalization caps saved builds and drops invalid compare ids", () => {
  const builds = Array.from({ length: 120 }, (_, index) => fixtureBuild({ id: "build-" + index, name: "Build " + index }));
  const workspace = normalizeWorkspace({
    current: fixtureBuild(),
    savedBuilds: builds,
    compareBuildIds: [...builds.map((build) => build.id), "missing-build"],
  });
  assert.equal(workspace.savedBuilds.length, 100);
  assert.equal(workspace.compareBuildIds.length, 4);
  for (const id of workspace.compareBuildIds) assert.ok(workspace.savedBuilds.some((build) => build.id === id));
});

test("workspace normalization drops products with an unknown id or wrong category", () => {
  const current = fixtureBuild({
    components: {
      cpu: { productId: "does-not-exist", condition: "new" },
      gpu: { productId: "gpu-rtx-4060", condition: "used" },
      motherboard: { productId: "cpu-i5-12400f", condition: "new" },
    },
  });
  const workspace = normalizeWorkspace({ current });
  assert.equal(workspace.current.components.cpu, undefined);
  assert.equal(workspace.current.components.motherboard, undefined);
  assert.deepEqual(workspace.current.components.gpu, { productId: "gpu-rtx-4060", condition: "used" });
});

test("local price overrides are bounded and can never claim verified status", () => {
  const overrides = normalizeOverrides({
    "gpu-rtx-4060": { productId: "gpu-rtx-4060", newPrice: 9999, usedPrice: null, status: "verified", verifiedAt: "2026-01-01" },
    "cpu-i5-12400f": { productId: "cpu-i5-12400f", newPrice: -1 },
    unknown: { productId: "unknown", newPrice: 1000 },
  });
  assert.deepEqual(Object.keys(overrides), ["gpu-rtx-4060"]);
  assert.equal(overrides["gpu-rtx-4060"].newPrice, 9999);
  assert.equal(overrides["gpu-rtx-4060"].usedPrice, null);
  assert.equal(overrides["gpu-rtx-4060"].status, "pending");
});

test("storage helpers stay usable when localStorage is unavailable", () => {
  assert.equal(safeWorkspaceStorage.getItem("missing"), null);
  assert.doesNotThrow(() => safeWorkspaceStorage.setItem("test", "value"));
  assert.equal(safeWorkspaceStorage.getItem("test"), "value");
  safeWorkspaceStorage.removeItem("test");
  assert.equal(safeWorkspaceStorage.getItem("test"), null);
});
