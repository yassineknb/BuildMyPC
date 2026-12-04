import { getProduct } from "@/lib/catalog";
import { effectivePrice, resolveParts } from "@/lib/pricing";
import { fromBase64Url, toBase64Url, uid } from "@/lib/utils";
import type { Build, BuildComponentSelection, CategoryId, MarketMode, PriceOverride, UseCaseId } from "@/lib/types";
import { CATEGORY_IDS, USE_CASE_IDS } from "@/lib/types";

interface CompactBuild {
  v: 1; n: string; m: MarketMode; b: number | null; u: UseCaseId | null;
  c: Array<[CategoryId, string, "new" | "used"]>;
}

const MAX_SHARED_ENCODED_LENGTH = 4096;

function cleanName(value: unknown) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

export function encodeBuild(build: Build): string {
  const compact: CompactBuild = {
    v: 1, n: cleanName(build.name) || "Build BuildMyPC", m: build.mode, b: build.budget ?? null, u: build.useCase ?? null,
    c: Object.entries(build.components).filter((entry): entry is [string, BuildComponentSelection] => Boolean(entry[1])).map(([category, selection]) => [category as CategoryId, selection.productId, selection.condition]),
  };
  return toBase64Url(JSON.stringify(compact));
}

export function decodeBuild(encoded: string): Build | null {
  try {
    if (typeof encoded !== "string" || encoded.length === 0 || encoded.length > MAX_SHARED_ENCODED_LENGTH) return null;
    const parsed = JSON.parse(fromBase64Url(encoded)) as CompactBuild;
    if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.c) || parsed.c.length > CATEGORY_IDS.length * 2) return null;
    const components: Record<string, BuildComponentSelection | undefined> = {};
    for (const item of parsed.c) {
      if (!Array.isArray(item) || item.length !== 3) continue;
      const [category, productId, condition] = item;
      if (!CATEGORY_IDS.includes(category) || !getProduct(productId)) continue;
      components[category] = { productId, condition: condition === "used" ? "used" : "new" };
    }
    const mode: MarketMode = parsed.m === "used" || parsed.m === "hybrid" ? parsed.m : "new";
    const useCase = parsed.u && USE_CASE_IDS.includes(parsed.u) ? parsed.u : null;
    const now = new Date().toISOString();
    return {
      id: uid("shared"), name: cleanName(parsed.n) || "Build partagé",
      components, mode, createdAt: now, updatedAt: now, public: true,
      budget: typeof parsed.b === "number" && Number.isFinite(parsed.b) && parsed.b > 0 && parsed.b <= 10_000_000 ? parsed.b : null, useCase,
    };
  } catch {
    return null;
  }
}

export function shareUrl(build: Build): string {
  const encoded = encodeBuild(build);
  if (typeof window === "undefined") return "/builds/shared?b=" + encoded;
  return window.location.origin + "/builds/shared?b=" + encoded;
}

export function buildToJson(build: Build, overrides: Record<string, PriceOverride> = {}) {
  const parts = resolveParts(build.components);
  return {
    name: build.name, mode: build.mode, budget: build.budget, useCase: build.useCase,
    components: Object.fromEntries(Object.entries(parts).map(([category, product]) => {
      if (!product) return [category, null];
      const condition = build.components[category]?.condition ?? "new";
      return [category, {
        id: product.id, name: product.name, brand: product.brand, category, condition,
        price: effectivePrice(product, condition, overrides),
      }];
    })),
    localAnnotations: Object.keys(overrides).length,
    note: "Prix estimatifs de démonstration BuildMyPC.ma, annotations locales incluses le cas échéant — pas des offres en direct.",
    generatedAt: new Date().toISOString(),
  };
}

export function buildToCsv(build: Build, overrides: Record<string, PriceOverride> = {}): string {
  const data = buildToJson(build, overrides) as { components: Record<string, { name: string; brand: string; condition: string; price: number | null } | null> };
  const rows = [["Categorie", "Produit", "Marque", "Etat", "Prix (MAD)"]];
  for (const [category, item] of Object.entries(data.components)) {
    if (!item) continue;
    rows.push([category, item.name, item.brand, item.condition, item.price === null ? "" : String(item.price)]);
  }
  return rows.map((row) => row.map((cell) => '"' + cell.replaceAll('"', '""') + '"').join(",")).join("\n");
}

export function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = filename;
  document.body.appendChild(anchor); anchor.click(); anchor.remove();
  URL.revokeObjectURL(url);
}