"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, GitCompareArrows, Plus, Share2, Trash2, Upload } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { computePricing } from "@/lib/pricing";
import { useBuildStore } from "@/lib/store";
import { shareUrl } from "@/lib/build-io";
import { BuildCompareTable } from "./compare-table";
import type { Build } from "@/lib/types";

export function BuildsCompareWorkspace() {
  const { t, locale, nf } = useI18n();
  const router = useRouter();
  const savedBuilds = useBuildStore((state) => state.savedBuilds);
  const compareIds = useBuildStore((state) => state.compareBuildIds);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const toggleCompare = useBuildStore((state) => state.toggleCompare);
  const clearCompare = useBuildStore((state) => state.clearCompare);
  const loadBuild = useBuildStore((state) => state.loadBuild);
  const deleteBuild = useBuildStore((state) => state.deleteBuild);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const selected = compareIds.flatMap((id) => { const build = savedBuilds.find((item) => item.id === id); return build ? [build] : []; });
  const open = (build: Build) => { loadBuild(build); router.push("/builder"); };
  const share = async (build: Build) => {
    try { await navigator.clipboard.writeText(shareUrl(build)); setToast(t("builder.shareNote")); }
    catch { setToast(t("builder.copyManually")); }
  };

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"><div><p className="eyebrow mb-2">{t("builds.eyebrow")}</p><h1 className="max-w-[26ch] text-[clamp(28px,4vw,44px)] font-[650] tracking-[-.05em]">{t("builds.title")}</h1><p className="mt-3 max-w-[70ch] text-[12.5px] leading-relaxed text-muted">{t("builds.subtitle")}</p></div><div className="flex shrink-0 flex-wrap gap-2"><Link href="/builder" className="btn btn-primary btn-sm"><Plus className="h-3.5 w-3.5" />{t("builds.newBuild")}</Link><Link href="/saved" className="btn btn-secondary btn-sm">{t("builds.saved")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div></div>

      {savedBuilds.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-16 text-center"><GitCompareArrows className="mx-auto h-6 w-6 text-subtle" /><p className="mt-3 text-[14px] font-medium">{t("builds.empty")}</p><p className="mx-auto mt-1.5 max-w-[46ch] text-[11px] leading-relaxed text-muted">{t("builds.emptyBody")}</p><Link href="/builder" className="btn btn-primary btn-sm mt-4">{t("builds.newBuild")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div>
      ) : (
        <div className="space-y-4">
          <section className="card !p-4">
            <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-[12px] font-[630] tracking-[-.02em]">{t("builds.saved")}</p><p className="mt-0.5 text-[9px] text-subtle">{t("builds.max")} · {selected.length}/4</p></div>{selected.length > 0 && <button type="button" onClick={clearCompare} className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[10px] text-subtle">{t("builds.clear")}</button>}</div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {savedBuilds.map((build) => {
                const isSelected = compareIds.includes(build.id);
                const disabled = !isSelected && compareIds.length >= 4;
                const pricing = computePricing(build.components, build.mode, overrides, build.budget ?? null);
                return (
                  <div key={build.id} className={"rounded-xl border p-3 transition-colors " + (isSelected ? "border-[var(--primary)]/45 bg-[var(--primary-soft)]" : "border-line bg-[var(--elevated)]/40")}>
                    <div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="truncate text-[11.5px] font-[630]">{build.name}</p><p className="mt-0.5 text-[8.5px] text-subtle">{t("mode." + build.mode)} · {build.useCase ? t("useCase." + build.useCase) : t("builds.noUseCase")}</p></div><button type="button" onClick={() => toggleCompare(build.id)} disabled={disabled} aria-pressed={isSelected} aria-label={t("builds.add")} className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-md border " + (isSelected ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]" : "border-[var(--border-strong)] text-subtle")}>{isSelected ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <Plus className="h-3.5 w-3.5" />}</button></div>
                    <div className="mt-2 flex items-baseline justify-between gap-2"><p className="text-[13px] font-[650] tabular-nums">{pricing.knownPrices === 0 ? "—" : formatMad(pricing.total, locale)}</p><p className="text-[8.5px] text-subtle">{nf(pricing.knownPrices)}/{nf(pricing.totalSlots)} {t("common.parts")}</p></div>
                    <div className="mt-2 flex gap-1"><button type="button" onClick={() => open(build)} className="btn btn-ghost btn-sm !h-7 !min-h-0 !px-1.5 !text-[8.5px]"><Upload className="h-2.5 w-2.5" />{t("builds.load")}</button><button type="button" onClick={() => share(build)} className="btn btn-ghost btn-sm !h-7 !min-h-0 !px-1.5 !text-[8.5px]" aria-label={t("builder.share")}><Share2 className="h-2.5 w-2.5" /></button><button type="button" onClick={() => deleteBuild(build.id)} className="btn btn-ghost btn-sm !h-7 !min-h-0 !px-1.5 !text-[8.5px] text-subtle hover:text-[var(--danger)]" aria-label={t("builds.remove")}><Trash2 className="h-2.5 w-2.5" /></button></div>
                  </div>
                );
              })}
            </div>
          </section>
          <BuildCompareTable builds={selected} overrides={overrides} onRemove={toggleCompare} onLoad={open} onShare={share} />
        </div>
      )}

      {toast && <div role="status" className="fixed bottom-24 end-4 z-[90] flex max-w-sm items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-[11.5px] shadow-2xl xl:bottom-6"><Check className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" />{toast}</div>}
    </div>
  );
}