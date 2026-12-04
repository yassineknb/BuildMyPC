import { getProduct } from "./catalog";
import { CATEGORY_IDS, USE_CASE_IDS } from "./types";
import type { Build, CategoryId, MarketMode, PriceOverride, SavedBuild, UseCaseId } from "./types";
import { uid } from "./utils";

export interface Preferences {
  defaultMode: MarketMode;
  reduceMotion: boolean;
}

export const DEFAULT_PREFERENCES: Preferences = {
  defaultMode: "new",
  reduceMotion: false,
};

export interface PersistedWorkspace {
  current: Build;
  savedBuilds: SavedBuild[];
  compareBuildIds: string[];
  priceOverrides: Record<string, PriceOverride>;
  preferences: Preferences;
}

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function boundedString(value: unknown, fallback: string, maxLength: number): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLength) : fallback;
}

function validDate(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const time = Date.parse(value);
  return Number.isFinite(time) ? new Date(time).toISOString() : fallback;
}

function isMode(value: unknown): value is MarketMode {
  return value === "new" || value === "used" || value === "hybrid";
}

export function createBuild(partial?: Partial<Build>): Build {
  const now = new Date().toISOString();
  return {
    id: partial?.id ?? uid("build"),
    name: partial?.name ?? "Mon build",
    components: partial?.components ?? {},
    mode: partial?.mode ?? "new",
    createdAt: partial?.createdAt ?? now,
    updatedAt: partial?.updatedAt ?? now,
    public: partial?.public ?? false,
    note: partial?.note,
    budget: partial?.budget ?? null,
    useCase: partial?.useCase ?? null,
  };
}

export function normalizeComponents(value: unknown): Build["components"] {
  if (!isRecord(value)) return {};
  const components: Build["components"] = {};
  for (const category of CATEGORY_IDS) {
    const selection = value[category];
    if (!isRecord(selection) || typeof selection.productId !== "string") continue;
    const product = getProduct(selection.productId);
    if (!product || product.category !== category) continue;
    const condition = selection.condition === "used" ? "used" : "new";
    components[category as CategoryId] = { productId: product.id, condition };
  }
  return components;
}

export function normalizeBuild(value: unknown, fallback?: Build): Build | null {
  if (!isRecord(value)) return fallback ?? null;
  const base = fallback ?? createBuild();
  const mode = isMode(value.mode) ? value.mode : base.mode;
  const budget = value.budget;
  const useCase = typeof value.useCase === "string" && (USE_CASE_IDS as readonly string[]).includes(value.useCase)
    ? (value.useCase as UseCaseId)
    : null;
  return {
    id: boundedString(value.id, base.id, 120),
    name: boundedString(value.name, base.name, 80),
    components: normalizeComponents(value.components),
    mode,
    createdAt: validDate(value.createdAt, base.createdAt),
    updatedAt: validDate(value.updatedAt, base.updatedAt),
    public: value.public === true,
    note: typeof value.note === "string" ? value.note.slice(0, 500) : undefined,
    budget: typeof budget === "number" && Number.isFinite(budget) && budget > 0 && budget <= 10_000_000 ? budget : null,
    useCase,
  };
}

function normalizePrice(value: unknown): number | null | undefined {
  if (value === null) return null;
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0 || value > 100_000_000) return undefined;
  return Math.round(value * 100) / 100;
}

export function normalizeOverrides(value: unknown): Record<string, PriceOverride> {
  if (!isRecord(value)) return {};
  const overrides: Record<string, PriceOverride> = {};
  let count = 0;
  for (const [productId, raw] of Object.entries(value)) {
    if (count >= 500 || !isRecord(raw) || !getProduct(productId)) continue;
    const newPrice = normalizePrice(raw.newPrice);
    const usedPrice = normalizePrice(raw.usedPrice);
    if (newPrice === undefined && usedPrice === undefined) continue;
    const note = typeof raw.note === "string" ? raw.note.slice(0, 300) : undefined;
    overrides[productId] = {
      productId,
      ...(newPrice !== undefined ? { newPrice } : {}),
      ...(usedPrice !== undefined ? { usedPrice } : {}),
      // A local annotation is never a verified market quote. Older builds may
      // contain "verified" because an earlier editor wrote it automatically.
      verifiedAt: validDate(raw.verifiedAt, new Date().toISOString()),
      status: raw.status === "flagged" ? "flagged" : "pending",
      ...(note ? { note } : {}),
    };
    count += 1;
  }
  return overrides;
}

export function normalizePreferences(value: unknown): Preferences {
  if (!isRecord(value)) return { ...DEFAULT_PREFERENCES };
  return {
    defaultMode: isMode(value.defaultMode) ? value.defaultMode : DEFAULT_PREFERENCES.defaultMode,
    reduceMotion: value.reduceMotion === true,
  };
}

/** Validate and repair a persisted workspace before Zustand exposes it to the UI. */
export function normalizeWorkspace(value: unknown, fallbackCurrent?: Build): PersistedWorkspace {
  const record = isRecord(value) ? value : {};
  const current = normalizeBuild(record.current, fallbackCurrent ?? createBuild()) ?? createBuild();
  const savedBuilds: SavedBuild[] = [];
  const ids = new Set<string>();
  if (Array.isArray(record.savedBuilds)) {
    for (const raw of record.savedBuilds.slice(0, 100)) {
      const build = normalizeBuild(raw);
      if (!build || ids.has(build.id)) continue;
      ids.add(build.id);
      savedBuilds.push(build);
    }
  }
  const compareBuildIds = Array.isArray(record.compareBuildIds)
    ? Array.from(new Set(record.compareBuildIds.filter((id): id is string => typeof id === "string"))).filter((id) => ids.has(id)).slice(0, 4)
    : [];
  return {
    current,
    savedBuilds,
    compareBuildIds,
    priceOverrides: normalizeOverrides(record.priceOverrides),
    preferences: normalizePreferences(record.preferences),
  };
}

const memoryStorage = new Map<string, string>();

/** localStorage can throw in private mode or when the quota is full. */
export const safeWorkspaceStorage = {
  getItem(name: string): string | null {
    if (typeof window === "undefined") return memoryStorage.get(name) ?? null;
    try {
      return window.localStorage.getItem(name);
    } catch {
      return memoryStorage.get(name) ?? null;
    }
  },
  setItem(name: string, value: string): void {
    memoryStorage.set(name, value);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(name, value);
    } catch {
      /* The in-memory copy keeps the current session usable. */
    }
  },
  removeItem(name: string): void {
    memoryStorage.delete(name);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(name);
    } catch {
      /* ignore */
    }
  },
};