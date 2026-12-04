"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, Calculator, FolderOpen, GitCompareArrows, Plus, TrendingUp } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { analyzeCompatibility } from "@/lib/compatibility";
import { computePricing, resolveParts } from "@/lib/pricing";
import { useBuildStore } from "@/lib/store";
import { DemoBadge } from "@/components/ui";
import { CurrentBuildCard } from "./current-card";
import { DashboardTool } from "./tool-link";

export function DashboardWorkspace() {
  const { t, locale, nf } = useI18n();
  const current = useBuildStore((state) => state.current);
  const savedBuilds = useBuildStore((state) => state.savedBuilds);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const hasHydrated = useBuildStore((state) => state.hasHydrated);
  const setHasHydrated = useBuildStore((state) => state.setHasHydrated);
  useEffect(() => { if (!hasHydrated) { const timer = window.setTimeout(() => setHasHydrated(true), 600); return () => window.clearTimeout(timer); } }, [hasHydrated, setHasHydrated]);

  const currentPricing = computePricing(current.components, current.mode, overrides, current.budget ?? null);
  const recent = useMemo(() => [...savedBuilds].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt)).slice(0, 3), [savedBuilds]);
  const portfolio = useMemo(() => savedBuilds.reduce((sum, build) => sum + computePricing(build.components, build.mode, overrides, build.budget ?? null).total, 0), [savedBuilds, overrides]);
  const compatibleCount = useMemo(() => savedBuilds.filter((build) => analyzeCompatibility(resolveParts(build.components)).status !== "incompatible").length, [savedBuilds]);

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"><div className="max-w-[70ch]"><p className="eyebrow mb-2">{t("dashboard.eyebrow")}</p><h1 className="text-[clamp(28px,4.4vw,48px)] font-[650] tracking-[-.05em]">{t("dashboard.title")}</h1><p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t("dashboard.subtitle")}</p><div className="mt-3 flex flex-wrap gap-1.5"><DemoBadge compact /><span className="badge badge-muted">{t("dashboard.local")}</span></div></div><div className="flex shrink-0 flex-wrap gap-2"><Link href="/builder" className="btn btn-primary btn-sm"><Plus className="h-3.5 w-3.5" />{t("dashboard.new")}</Link><Link href="/saved" className="btn btn-secondary btn-sm"><FolderOpen className="h-3.5 w-3.5" />{t("dashboard.saved")}</Link></div></div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("dashboard.saved")}</p><p className="mt-1 text-[26px] font-[660] tracking-[-.04em] tabular-nums">{nf(savedBuilds.length)}</p><div className="mt-1 h-1 overflow-hidden rounded-full bg-[var(--elevated)]"><div className="h-full rounded-full bg-[var(--primary)]" style={{ width: Math.min(100, savedBuilds.length * 20) + "%" }} /></div></div>
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("dashboard.portfolio")}</p><p className="mt-1 text-[22px] font-[660] tracking-[-.04em] tabular-nums">{savedBuilds.length === 0 ? "—" : formatMad(portfolio, locale)}</p><p className="mt-1 text-[8.5px] text-subtle">{t("common.demoNote")}</p></div>
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("dashboard.current")}</p><p className="mt-1 text-[22px] font-[660] tracking-[-.04em] tabular-nums">{currentPricing.knownPrices === 0 ? "—" : formatMad(currentPricing.total, locale)}</p><p className="mt-1 text-[8.5px] text-subtle">{t("saved.parts", { known: nf(currentPricing.knownPrices), total: nf(currentPricing.totalSlots) })}</p></div>
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("dashboard.compatibleCount")}</p><p className="mt-1 text-[26px] font-[660] tracking-[-.04em] tabular-nums">{nf(compatibleCount)}<span className="text-[11px] text-subtle">/{nf(savedBuilds.length)}</span></p><p className="mt-1 text-[8.5px] text-subtle">{savedBuilds.length ? t("dashboard.compatibleHint") : t("dashboard.noBuild")}</p></div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]">
        <CurrentBuildCard />
        <section className="space-y-3">
          <div className="card !p-4"><div className="flex items-center justify-between gap-2"><h2 className="section-title !text-[15px]">{t("dashboard.recent")}</h2><Link href="/saved" className="text-[9px] font-medium text-muted hover:text-foreground">{t("dashboard.viewAll")}</Link></div>{recent.length === 0 ? <p className="mt-3 text-[10px] leading-relaxed text-subtle">{t("dashboard.noBuildBody")}</p> : <div className="mt-2 space-y-1.5">{recent.map((build) => { const pricing = computePricing(build.components, build.mode, overrides, build.budget ?? null); return <Link key={build.id} href="/saved" className="flex items-center justify-between gap-2 rounded-lg border border-line bg-[var(--elevated)]/40 px-2.5 py-2 hover:border-[var(--border-strong)]"><span className="truncate text-[10px] font-medium">{build.name}</span><span className="shrink-0 text-[9.5px] tabular-nums text-subtle">{formatMad(pricing.total, locale)}</span></Link>; })}</div>}<Link href="/builder" className="btn btn-ghost btn-sm mt-2 !h-8 !min-h-0 w-full !text-[9.5px]"><Plus className="h-3 w-3" />{t("dashboard.new")}</Link></div>
          <div className="card !p-4"><h2 className="section-title !text-[15px]">{t("dashboard.tools")}</h2><div className="mt-2 grid gap-1.5"><DashboardTool href="/estimator" icon={<Calculator className="h-3.5 w-3.5" />} title={t("dashboard.tool.estimator")} body={t("dashboard.tool.estimatorBody")} /><DashboardTool href="/upgrade" icon={<TrendingUp className="h-3.5 w-3.5" />} title={t("dashboard.tool.upgrade")} body={t("dashboard.tool.upgradeBody")} /><DashboardTool href="/prices" icon={<BarChart3 className="h-3.5 w-3.5" />} title={t("dashboard.tool.prices")} body={t("dashboard.tool.pricesBody")} /><DashboardTool href="/compare" icon={<GitCompareArrows className="h-3.5 w-3.5" />} title={t("dashboard.tool.compare")} body={t("dashboard.tool.compareBody")} /></div></div>
        </section>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><p className="text-[9px] leading-relaxed text-subtle">{t("dashboard.trustBody")}</p><Link href="/methodology" className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[9.5px]">{t("hero.trust.cta")}<ArrowRight className="h-3 w-3 rtl:rotate-180" /></Link></div>
    </div>
  );
}