"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getProduct } from "./catalog";
import { preferredCondition, resolveAvailableCondition } from "./conditions";
import type { Build, BuildComponentSelection, CategoryId, MarketMode, PriceOverride, SavedBuild, UseCaseId } from "./types";
import { uid } from "./utils";
import {
  DEFAULT_PREFERENCES,
  createBuild,
  normalizeBuild,
  normalizeOverrides,
  normalizePreferences,
  normalizeWorkspace,
  safeWorkspaceStorage,
} from "./workspace-state";
import type { PersistedWorkspace } from "./workspace-state";

export interface Preferences {
  defaultMode: MarketMode;
  reduceMotion: boolean;
}

interface BuildState {
  current: Build;
  savedBuilds: SavedBuild[];
  compareBuildIds: string[];
  priceOverrides: Record<string, PriceOverride>;
  preferences: Preferences;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  setComponent: (category: CategoryId, productId: string | null, condition?: "new" | "used") => void;
  setCondition: (category: CategoryId, condition: "new" | "used") => void;
  removeComponent: (category: CategoryId) => void;
  setName: (name: string) => void;
  setMode: (mode: MarketMode) => void;
  setBudget: (budget: number | null) => void;
  setUseCase: (useCase: UseCaseId | null) => void;
  resetBuild: () => void;
  loadBuild: (build: Build) => void;
  saveCurrent: (name?: string) => string;
  deleteBuild: (id: string) => void;
  duplicateBuild: (id: string) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  setPriceOverride: (override: PriceOverride) => void;
  clearPriceOverride: (productId: string) => void;
  setPreferences: (patch: Partial<Preferences>) => void;
}

function makeBuild(partial?: Partial<Build>): Build {
  return createBuild(partial);
}

const storage = createJSONStorage(() => safeWorkspaceStorage);

export const useBuildStore = create<BuildState>()(
  persist(
    (set, get) => ({
      current: makeBuild(),
      savedBuilds: [],
      compareBuildIds: [],
      priceOverrides: {},
      preferences: { ...DEFAULT_PREFERENCES },
      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
      setComponent: (category, productId, condition) =>
        set((state) => {
          const components = { ...state.current.components };
          if (productId === null) delete components[category];
          else {
            const product = getProduct(productId);
            if (!product || product.category !== category) return state;
            const previous = components[category];
            const requested = condition ?? previous?.condition ?? preferredCondition(category, state.current.mode);
            const nextCondition = resolveAvailableCondition(product, requested, state.priceOverrides) ?? requested;
            components[category] = { productId, condition: nextCondition };
          }
          return { current: { ...state.current, components, updatedAt: new Date().toISOString() } };
        }),
      setCondition: (category, condition) =>
        set((state) => {
          const previous = state.current.components[category];
          if (!previous) return state;
          const product = getProduct(previous.productId);
          if (!product) return state;
          const nextCondition = resolveAvailableCondition(product, condition, state.priceOverrides);
          if (!nextCondition) return state;
          return {
            current: {
              ...state.current,
              components: { ...state.current.components, [category]: { ...previous, condition: nextCondition } },
              updatedAt: new Date().toISOString(),
            },
          };
        }),
      removeComponent: (category) =>
        set((state) => {
          const components = { ...state.current.components };
          delete components[category];
          return { current: { ...state.current, components, updatedAt: new Date().toISOString() } };
        }),
      setName: (name) => set((state) => ({ current: { ...state.current, name: name.trim().slice(0, 80) || "Mon build", updatedAt: new Date().toISOString() } })),
      setMode: (mode) =>
        set((state) => {
          const components: Record<string, BuildComponentSelection | undefined> = {};
          for (const category of Object.keys(state.current.components) as CategoryId[]) {
            const selection = state.current.components[category];
            if (!selection) continue;
            const product = getProduct(selection.productId);
            if (!product) {
              components[category] = selection;
              continue;
            }
            const requested = preferredCondition(category, mode);
            components[category] = {
              ...selection,
              condition: resolveAvailableCondition(product, requested, state.priceOverrides) ?? selection.condition,
            };
          }
          return { current: { ...state.current, mode, components, updatedAt: new Date().toISOString() } };
        }),
      setBudget: (budget) =>
        set((state) => ({
          current: {
            ...state.current,
            budget: typeof budget === "number" && Number.isFinite(budget) && budget > 0 && budget <= 10_000_000 ? budget : null,
            updatedAt: new Date().toISOString(),
          },
        })),
      setUseCase: (useCase) => set((state) => ({ current: { ...state.current, useCase, updatedAt: new Date().toISOString() } })),
      resetBuild: () =>
        set((state) => ({
          current: makeBuild({ name: state.current.name, mode: state.preferences.defaultMode, budget: state.current.budget, useCase: state.current.useCase }),
        })),
      loadBuild: (build) =>
        set((state) => {
          const normalized = normalizeBuild(build, state.current);
          if (!normalized) return state;
          return { current: { ...normalized, updatedAt: new Date().toISOString() } };
        }),
      saveCurrent: (name) => {
        const state = get();
        const existing = state.savedBuilds.find((build) => build.id === state.current.id);
        const build: SavedBuild = {
          ...state.current,
          name: (name ?? state.current.name).trim().slice(0, 80) || "Mon build",
          updatedAt: new Date().toISOString(),
          createdAt: existing?.createdAt ?? state.current.createdAt,
        };
        set((currentState) => ({
          current: build,
          savedBuilds: existing
            ? currentState.savedBuilds.map((item) => (item.id === build.id ? build : item))
            : [build, ...currentState.savedBuilds].slice(0, 100),
        }));
        return build.id;
      },
      deleteBuild: (id) =>
        set((state) => ({
          savedBuilds: state.savedBuilds.filter((build) => build.id !== id),
          compareBuildIds: state.compareBuildIds.filter((buildId) => buildId !== id),
        })),
      duplicateBuild: (id) =>
        set((state) => {
          const source = state.savedBuilds.find((build) => build.id === id);
          if (!source) return state;
          const copy: SavedBuild = { ...source, id: uid("build"), name: (source.name + " (copie)").slice(0, 80), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
          return { savedBuilds: [copy, ...state.savedBuilds].slice(0, 100) };
        }),
      toggleCompare: (id) =>
        set((state) => {
          const exists = state.compareBuildIds.includes(id);
          if (exists) return { compareBuildIds: state.compareBuildIds.filter((item) => item !== id) };
          if (state.compareBuildIds.length >= 4 || !state.savedBuilds.some((build) => build.id === id)) return state;
          return { compareBuildIds: [...state.compareBuildIds, id] };
        }),
      clearCompare: () => set({ compareBuildIds: [] }),
      setPriceOverride: (override) => {
        const normalized = normalizeOverrides({ [override.productId]: override })[override.productId];
        if (!normalized) return;
        set((state) => ({ priceOverrides: { ...state.priceOverrides, [override.productId]: normalized } }));
      },
      clearPriceOverride: (productId) =>
        set((state) => {
          const next = { ...state.priceOverrides };
          delete next[productId];
          return { priceOverrides: next };
        }),
      setPreferences: (patch) => set((state) => ({ preferences: normalizePreferences({ ...state.preferences, ...patch }) })),
    }),
    {
      name: "buildmypc.workspace.v1",
      version: 2,
      storage,
      partialize: (state) => ({
        current: state.current,
        savedBuilds: state.savedBuilds,
        compareBuildIds: state.compareBuildIds,
        priceOverrides: state.priceOverrides,
        preferences: state.preferences,
      }),
      migrate: (persistedState) => persistedState as PersistedWorkspace,
      merge: (persistedState, currentState) => {
        const normalized = normalizeWorkspace(persistedState, currentState.current);
        return { ...currentState, ...normalized };
      },
      onRehydrateStorage: () => (state, error) => {
        if (state) {
          state.setHasHydrated(true);
          return;
        }
        // Corrupted or rejected storage must not leave the UI stuck on a skeleton.
        if (error && typeof window !== "undefined") {
          queueMicrotask(() => useBuildStore.setState({ hasHydrated: true }));
        }
      },
    },
  ),
);

export function getSavedBuild(id: string): SavedBuild | undefined {
  return useBuildStore.getState().savedBuilds.find((build) => build.id === id);
}