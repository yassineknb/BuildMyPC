"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Share2 } from "lucide-react";
import { CORE_CATEGORIES } from "@/lib/catalog";
import { computePricing } from "@/lib/pricing";
import { useBuildStore } from "@/lib/store";
import { useI18n, formatMad } from "@/lib/i18n";
import { PRESET_BY_ID } from "@/lib/sample-builds";
import { buildToCsv, buildToJson, downloadFile, shareUrl } from "@/lib/build-io";
import { CategoryRail } from "@/components/builder/category-rail";
import { BuilderToolbar } from "@/components/builder/toolbar";
import { BuilderBrowser } from "@/components/builder/browser";
import { BuildSummary } from "@/components/builder/summary";
import { BuilderOverlays } from "@/components/builder/overlays";
import { CATEGORY_IDS } from "@/lib/types";
import type { CategoryId, MarketMode } from "@/lib/types";

const ALL_CATEGORIES: CategoryId[] = [...CORE_CATEGORIES, ...CATEGORY_IDS.filter((category) => !CORE_CATEGORIES.includes(category))];

export function BuilderWorkbench() {
  const { t, locale } = useI18n();
  const searchParams = useSearchParams();
  const current = useBuildStore((state) => state.current);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const hasHydrated = useBuildStore((state) => state.hasHydrated);
  const setHasHydrated = useBuildStore((state) => state.setHasHydrated);
  const setComponent = useBuildStore((state) => state.setComponent);
  const removeComponent = useBuildStore((state) => state.removeComponent);
  const setCondition = useBuildStore((state) => state.setCondition);
  const setName = useBuildStore((state) => state.setName);
  const setMode = useBuildStore((state) => state.setMode);
  const setBudget = useBuildStore((state) => state.setBudget);
  const setUseCase = useBuildStore((state) => state.setUseCase);
  const resetBuild = useBuildStore((state) => state.resetBuild);
  const loadBuild = useBuildStore((state) => state.loadBuild);
  const saveCurrent = useBuildStore((state) => state.saveCurrent);

  const [active, setActive] = useState<CategoryId>("cpu");
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareLink, setShareLink] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const applied = useRef(false);

  useEffect(() => {
    if (!hasHydrated) {
      const timer = window.setTimeout(() => setHasHydrated(true), 600);
      return () => window.clearTimeout(timer);
    }
    if (applied.current) return;
    applied.current = true;
    const preset = searchParams.get("preset");
    if (preset && PRESET_BY_ID.has(preset)) { loadBuild(PRESET_BY_ID.get(preset)!); return; }
    const category = searchParams.get("category");
    if (category && CATEGORY_IDS.includes(category as CategoryId)) setActive(category as CategoryId);
    const mode = searchParams.get("mode");
    if (mode === "new" || mode === "used" || mode === "hybrid") setMode(mode as MarketMode);
  }, [hasHydrated, searchParams, loadBuild, setMode, setHasHydrated]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!shareOpen && !summaryOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setShareOpen(false); setSummaryOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shareOpen, summaryOpen]);

  const selectedCount = ALL_CATEGORIES.filter((category) => current.components[category]).length;
  const quickPricing = computePricing(current.components, current.mode, overrides, current.budget ?? null);

  const addProduct = (category: CategoryId, productId: string, condition: "new" | "used") => {
    setComponent(category, productId, condition);
    const nextCore = CORE_CATEGORIES.find((item) => item !== category && !current.components[item]);
    if (nextCore) setActive(nextCore);
    setToast(t("builder.addedToast", { category: t("category." + category) }));
  };

  const handleSave = () => { saveCurrent(); setToast(t("builder.savedToast")); };
  const openShare = () => { setShareLink(shareUrl(current)); setShareOpen(true); };
  const copyShare = async () => {
    try { await navigator.clipboard.writeText(shareLink); setToast(t("builder.sharedToast")); }
    catch { setToast(t("builder.copyManually")); }
  };
  const handleExport = (format: "csv" | "json") => {
    if (format === "csv") downloadFile(buildToCsv(current, overrides), "buildmypc-build.csv", "text/csv;charset=utf-8");
    else downloadFile(JSON.stringify(buildToJson(current, overrides), null, 2), "buildmypc-build.json", "application/json");
  };

  return (
    <div className="container-page py-6 pb-28 lg:py-8 lg:pb-8">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow mb-2">{t("builder.eyebrow")}</p>
          <h1 className="text-[clamp(25px,3.2vw,36px)] font-[650] tracking-[-.045em]">{t("builder.title")}</h1>
          <p className="mt-2 max-w-[66ch] text-[12px] leading-relaxed text-muted">{t("builder.subtitle")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge badge-warning min-w-0 max-w-full !whitespace-normal !text-start !leading-relaxed">{t("builder.demoNote")}</span>
          <button type="button" onClick={() => setSummaryOpen(true)} className="btn btn-secondary btn-sm lg:hidden">{t("builder.viewSummary")}</button>
        </div>
      </div>

      <BuilderToolbar build={current} onName={setName} onMode={setMode} onBudget={setBudget} onUseCase={setUseCase} onReset={() => { if (window.confirm(t("builder.resetConfirm"))) resetBuild(); }} />

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[210px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_330px]">
        <CategoryRail active={active} components={current.components} overrides={overrides} onSelect={setActive} />
        <BuilderBrowser active={active} components={current.components} mode={current.mode} useCase={current.useCase ?? null} overrides={overrides}
          onAdd={addProduct} onRemove={removeComponent} onCondition={setCondition} />
        <div className="hidden xl:sticky xl:top-20 xl:block">
          <BuildSummary build={current} overrides={overrides} onEdit={setActive} onSave={handleSave} onShare={openShare} onExport={handleExport} />
        </div>
      </div>

      <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[color-mix(in_srgb,var(--background)_93%,transparent)] p-3 backdrop-blur-xl xl:hidden">
        <div className="container-page flex items-center justify-between gap-3 px-0">
          <div><p className="text-[9px] uppercase tracking-wider text-subtle">{t("builder.summary.estimated")} · {selectedCount}/{ALL_CATEGORIES.length}</p><p className="text-[16px] font-[650] tracking-[-.03em]">{formatMad(quickPricing.total, locale)}</p></div>
          <div className="flex gap-2"><button type="button" onClick={openShare} className="btn btn-secondary btn-sm" aria-label={t("builder.share")}><Share2 className="h-3.5 w-3.5" /></button><button type="button" onClick={() => setSummaryOpen(true)} className="btn btn-primary btn-sm">{t("builder.viewSummary")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></button></div>
        </div>
      </div>

      <BuilderOverlays summaryOpen={summaryOpen} shareOpen={shareOpen} build={current} overrides={overrides} shareLink={shareLink} toast={toast}
        onCloseSummary={() => setSummaryOpen(false)} onCloseShare={() => setShareOpen(false)}
        onEdit={setActive} onSave={handleSave} onShare={openShare} onExport={handleExport} onCopy={copyShare} />
    </div>
  );
}