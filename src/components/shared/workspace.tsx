"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Download, Link2, Share2, Upload } from "lucide-react";
import { analyzeCompatibility } from "@/lib/compatibility";
import { decodeBuild, buildToJson, downloadFile, shareUrl } from "@/lib/build-io";
import { useI18n, formatMad } from "@/lib/i18n";
import { computePricing, resolveParts } from "@/lib/pricing";
import { makePartsList } from "@/lib/build-view";
import { useBuildStore } from "@/lib/store";
import { DemoBadge } from "@/components/ui";
import type { Build } from "@/lib/types";

export function SharedBuildWorkspace() {
  const { t, locale, nf } = useI18n();
  const router = useRouter();
  const params = useSearchParams();
  const overrides = useBuildStore((state) => state.priceOverrides);
  const loadBuild = useBuildStore((state) => state.loadBuild);
  const [build, setBuild] = useState<Build | null>(null);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const applied = useRef(false);

  useEffect(() => {
    if (applied.current) return;
    applied.current = true;
    const encoded = params.get("b") ?? "";
    setBuild(encoded ? decodeBuild(encoded) : null);
    setReady(true);
  }, [params]);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(null), 3200); return () => window.clearTimeout(timer); }, [toast]);

  const rows = useMemo(() => (build ? makePartsList(build.components, overrides) : []), [build, overrides]);
  const pricing = useMemo(() => (build ? computePricing(build.components, build.mode, overrides, build.budget ?? null) : null), [build, overrides]);
  const compat = useMemo(() => analyzeCompatibility(resolveParts(build?.components ?? {})), [build]);
  const issues = useMemo(() => ({ errors: compat.issues.filter((issue) => issue.severity === "error").length, warnings: compat.issues.filter((issue) => issue.severity === "warning").length }), [compat]);

  const open = () => { if (!build) return; loadBuild(build); router.push("/builder"); };
  const copy = async () => { if (!build) return; try { await navigator.clipboard.writeText(shareUrl(build)); setToast(t("builder.shareNote")); } catch { setToast(t("builder.copyManually")); } };
  const exportBuild = () => { if (!build) return; downloadFile(JSON.stringify(buildToJson(build), null, 2), "buildmypc-build.json", "application/json"); };

  if (!ready) return <div className="container-page py-8"><div className="skeleton h-10 w-1/2" /><div className="skeleton mt-4 h-72 w-full rounded-2xl" /></div>;

  if (!build) return (
    <div className="container-page py-8">
      <div className="mb-4 flex items-center gap-2 text-[10px] text-subtle"><Link href="/saved" className="flex items-center gap-1 hover:text-foreground"><ArrowLeft className="h-3 w-3 rtl:rotate-180" />{t("shared.back")}</Link></div>
      <div className="rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-20 text-center"><Link2 className="mx-auto h-6 w-6 text-subtle" /><h1 className="mt-3 text-[18px] font-[640] tracking-[-.03em]">{t("shared.invalid")}</h1><p className="mx-auto mt-1.5 max-w-[50ch] text-[11px] leading-relaxed text-muted">{t("shared.invalidBody")}</p><Link href="/builder" className="btn btn-primary btn-sm mt-4">{t("shared.load")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div>
    </div>
  );

  const tone = compat.status === "compatible" ? "badge-success" : compat.status === "warnings" ? "badge-warning" : compat.status === "incompatible" ? "badge-danger" : "badge-muted";
  return (
    <div className="container-page py-8">
      <div className="mb-4 flex flex-wrap items-center gap-2 text-[10px] text-subtle"><Link href="/saved" className="flex items-center gap-1 hover:text-foreground"><ArrowLeft className="h-3 w-3 rtl:rotate-180" />{t("shared.back")}</Link><span>/</span><span className="text-muted">{t("shared.eyebrow")}</span></div>
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"><div><p className="eyebrow mb-2">{t("shared.eyebrow")}</p><h1 className="max-w-[26ch] text-[clamp(26px,4vw,42px)] font-[650] tracking-[-.05em]">{build.name}</h1><p className="mt-3 max-w-[70ch] text-[12px] leading-relaxed text-muted">{t("shared.subtitle")}</p><div className="mt-3 flex flex-wrap gap-1.5"><span className="badge badge-muted">{t("mode." + build.mode)}</span><span className={"badge " + tone}>{t("compat.status." + compat.status)}</span>{build.budget && <span className="badge badge-warning">{formatMad(build.budget, locale)}</span>}<DemoBadge compact /></div></div><div className="flex shrink-0 flex-wrap gap-2"><button type="button" onClick={open} className="btn btn-primary btn-sm"><Upload className="h-3.5 w-3.5" />{t("shared.load")}</button><button type="button" onClick={copy} className="btn btn-secondary btn-sm"><Share2 className="h-3.5 w-3.5" />{t("shared.copy")}</button><button type="button" onClick={exportBuild} className="btn btn-ghost btn-sm"><Download className="h-3.5 w-3.5" />{t("saved.export")}</button></div></div>

      {pricing && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("builds.total")}</p><p className="mt-1.5 text-[24px] font-[660] tracking-[-.04em] tabular-nums">{pricing.knownPrices === 0 ? "—" : formatMad(pricing.total, locale)}</p><p className="mt-1 text-[8.5px] text-subtle">{t("saved.parts", { known: nf(pricing.knownPrices), total: nf(pricing.totalSlots) })}</p></div>
          <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("builds.useCase")}</p><p className="mt-1.5 text-[16px] font-[660] tracking-[-.03em]">{build.useCase ? t("useCase." + build.useCase) : "—"}</p><p className="mt-1 text-[8.5px] text-subtle">{t("builds.useCaseHint")}</p></div>
          <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("builds.compat")}</p><p className="mt-1.5 text-[15px] font-[660] tracking-[-.02em]">{t("compat.status." + compat.status)}</p><p className="mt-1 text-[8.5px] text-subtle">{t("shared.issueSummary", { errors: nf(issues.errors), warnings: nf(issues.warnings) })}</p></div>
          <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("builds.budget")}</p><p className="mt-1.5 text-[24px] font-[660] tracking-[-.04em] tabular-nums">{build.budget ? formatMad(build.budget, locale) : "—"}</p>{pricing.knownPrices < pricing.totalSlots ? <p className="mt-1 text-[8.5px] text-[var(--warning)]">{t("shared.partialBudget")}</p> : pricing.budgetUsage !== null && <p className="mt-1 text-[8.5px] text-subtle">{Math.round(pricing.budgetUsage)}%</p>}</div>
        </div>
      )}

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="card overflow-hidden !p-0">
          <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3"><h2 className="section-title !text-[16px]">{t("builds.parts")}</h2><span className="text-[9px] text-subtle">{rows.length}</span></div>
          <ul>{rows.map((row) => <li key={row.category} className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 last:border-0"><div className="min-w-0"><p className="text-[8px] uppercase tracking-wider text-subtle">{t("category." + row.category)}</p><p className="mt-0.5 truncate text-[11px] font-medium">{row.product.name}</p><p className="text-[8.5px] text-subtle">{row.condition === "used" ? t("builder.condition.used") : t("builder.condition.new")}</p></div><p className="shrink-0 text-[11px] font-[640] tabular-nums">{row.price !== null ? formatMad(row.price, locale) : t("common.priceUnavailable")}</p></li>)}</ul>
        </section>
        <aside className="space-y-4"><div className="card !p-4"><p className="text-[11px] font-[620]">{t("shared.notOwner")}</p><p className="mt-2 text-[9px] leading-relaxed text-subtle">{t("shared.subtitle")}</p></div><div className="card !p-4"><p className="text-[11px] font-[620]">{t("shared.load")}</p><p className="mt-2 text-[9px] leading-relaxed text-subtle">{t("common.demoNote")}</p><button type="button" onClick={open} className="btn btn-primary btn-sm mt-3 w-full">{t("shared.load")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></button></div></aside>
      </div>
      <p className="mt-4 text-[9px] leading-relaxed text-subtle">{t("common.demoNote")} · {t("product.noSeller")}</p>
      {toast && <div role="status" className="fixed bottom-24 end-4 z-[90] flex max-w-sm items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-[11.5px] shadow-2xl xl:bottom-6"><Check className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" />{toast}</div>}
    </div>
  );
}