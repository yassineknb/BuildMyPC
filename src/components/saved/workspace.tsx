"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, FolderOpen, Plus } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { isSavedBuild } from "@/lib/build-view";
import { computePricing } from "@/lib/pricing";
import { useBuildStore } from "@/lib/store";
import { buildToJson, downloadFile, shareUrl } from "@/lib/build-io";
import { SavedBuildCard } from "./build-card";
import type { Build } from "@/lib/types";

export function SavedWorkspace() {
  const { t, locale, nf } = useI18n();
  const router = useRouter();
  const savedBuilds = useBuildStore((state) => state.savedBuilds);
  const compareIds = useBuildStore((state) => state.compareBuildIds);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const hasHydrated = useBuildStore((state) => state.hasHydrated);
  const setHasHydrated = useBuildStore((state) => state.setHasHydrated);
  const loadBuild = useBuildStore((state) => state.loadBuild);
  const deleteBuild = useBuildStore((state) => state.deleteBuild);
  const duplicateBuild = useBuildStore((state) => state.duplicateBuild);
  const toggleCompare = useBuildStore((state) => state.toggleCompare);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => { if (!hasHydrated) { const timer = window.setTimeout(() => setHasHydrated(true), 600); return () => window.clearTimeout(timer); } }, [hasHydrated, setHasHydrated]);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(null), 3200); return () => window.clearTimeout(timer); }, [toast]);

  const total = useMemo(() => savedBuilds.reduce((sum, build) => sum + computePricing(build.components, build.mode, overrides, build.budget ?? null).total, 0), [savedBuilds, overrides]);
  const open = (build: Build) => {
    const {current} = useBuildStore.getState();
    if (Object.values(current.components).some(Boolean) && !isSavedBuild(current,savedBuilds) && !window.confirm(t("builder.resetConfirm"))) return;
    loadBuild(build);
    router.push("/builder");
  };
  const remove = (build: Build) => { if (!window.confirm(t("saved.deleteConfirm", { name: build.name }))) return; deleteBuild(build.id); setToast(t("saved.deleteToast")); };
  const duplicate = (build: Build) => { duplicateBuild(build.id); setToast(t("saved.duplicateToast")); };
  const share = async (build: Build) => { try { await navigator.clipboard.writeText(shareUrl(build)); setToast(t("builder.sharedToast")); } catch { setToast(t("builder.copyManually")); } };
  const exportBuild = (build: Build) => { downloadFile(JSON.stringify(buildToJson(build), null, 2), "buildmypc-build.json", "application/json"); };

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"><div><p className="eyebrow mb-2">{t("saved.eyebrow")}</p><h1 className="max-w-[24ch] text-[clamp(28px,4vw,44px)] font-[650] tracking-[-.05em]">{t("saved.title")}</h1><p className="mt-3 max-w-[70ch] text-[12.5px] leading-relaxed text-muted">{t("saved.subtitle")}</p></div><div className="flex shrink-0 flex-wrap gap-2"><Link href="/builder?fresh=1" className="btn btn-primary btn-sm"><Plus className="h-3.5 w-3.5" />{t("saved.create")}</Link><Link href="/builds/compare" className="btn btn-secondary btn-sm">{t("saved.compare")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div></div>

      {!hasHydrated ? <div className="grid gap-3 sm:grid-cols-2">{[0, 1].map((item) => <div key={item} className="skeleton h-56 rounded-2xl" />)}</div> : savedBuilds.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-16 text-center"><FolderOpen className="mx-auto h-6 w-6 text-subtle" /><p className="mt-3 text-[14px] font-medium">{t("saved.empty")}</p><p className="mx-auto mt-1.5 max-w-[46ch] text-[11px] leading-relaxed text-muted">{t("saved.emptyBody")}</p><Link href="/builder?fresh=1" className="btn btn-primary btn-sm mt-4">{t("saved.create")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-[var(--surface)] px-4 py-3"><p className="text-[11px] font-medium text-muted">{t("saved.stats", { count: nf(savedBuilds.length), amount: formatMad(total, locale) })}</p>{compareIds.length >= 2 ? <Link href="/builds/compare" className="btn btn-primary btn-sm !h-8 !min-h-0 !text-[10px]">{t("saved.compareCta")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link> : <p className="text-[9px] text-subtle">{{en:"Select 2 to 4 PCs to compare.",fr:"Choisissez 2 à 4 PC à comparer.",ar:"اختر من جهازين إلى أربعة للمقارنة."}[locale]}</p>}</div>
          <div className="grid gap-3 sm:grid-cols-2">{savedBuilds.map((build) => <SavedBuildCard key={build.id} build={build} selected={compareIds.includes(build.id)} disabled={!compareIds.includes(build.id) && compareIds.length >= 4} overrides={overrides} onLoad={open} onDelete={remove} onDuplicate={duplicate} onShare={share} onExport={exportBuild} onToggleCompare={toggleCompare} />)}</div>
          <p className="text-[9px] leading-relaxed text-subtle">{t("saved.demo")}</p>
        </div>
      )}
      {toast && <div role="status" className="fixed bottom-24 end-4 z-[90] flex max-w-sm items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-[11.5px] shadow-2xl xl:bottom-6"><Check className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" />{toast}</div>}
    </div>
  );
}
