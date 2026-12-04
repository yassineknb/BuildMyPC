import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { messages } from "../src/lib/messages";

function walk(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const full = path.join(directory, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = [...walk(path.join(process.cwd(), "src", "app")), ...walk(path.join(process.cwd(), "src", "components"))].filter((file) => file.endsWith(".tsx"));
const used = new Set<string>();
for (const file of files) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(/(?<![\w.])t\("([^"]+)"(?:\s*,\s*\{[^}]*\})?\)/g)) used.add(match[1]);
}

test("every literal translation key used by the UI exists in fr, ar and en", () => {
  assert.ok(used.size > 100);
  const missing: string[] = [];
  for (const key of used) {
    const entry = messages[key];
    if (!entry) { missing.push(key); continue; }
    for (const locale of ["fr", "ar", "en"] as const) if (!entry[locale] || entry[locale].trim().length === 0) missing.push(key + "." + locale);
  }
  assert.deepEqual(missing, []);
});

test("translation parameters are present in the template", () => {
  const problems: string[] = [];
  for (const [key, entry] of Object.entries(messages)) {
    for (const locale of ["fr", "ar", "en"] as const) {
      const template = entry[locale];
      if (!template) continue;
      const open = (template.match(/\{/g) ?? []).length;
      const close = (template.match(/\}/g) ?? []).length;
      if (open !== close) problems.push(key + "." + locale);
    }
  }
  assert.deepEqual(problems, []);
});
