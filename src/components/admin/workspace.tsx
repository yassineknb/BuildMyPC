"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, Database, Layers, ShieldAlert, SlidersHorizontal, Sparkles } from "lucide-react";
import { getProductsByCategory, PRODUCTS } from "@/lib/catalog";
import { CATEGORY_IDS } from "@/lib/types";
import { useI18n } from "@/lib/i18n";
import { useBuildStore } from "@/lib/store";
import { DemoBadge, InfoNote } from "@/components/ui";
import { OverrideEditor } from "./override-editor";
import { SourceTable } from "./source-table";

export function AdminWorkspace() {
  const { t, nf } = useI18n();
  const savedBuilds = useBuildStore((state) => state.savedBuilds);
  const priceOverrides = useBuildStore((state) => state.priceOverrides);
  const hasHydrated = useBuildStore((state) => state.hasHydrated);
  const setHasHydrated = useBuildStore((state) => state.setHasHydrated);
  useEffect(() => { if (!hasHydrated) { const timer = window.setTimeout(() => setHasHydrated(true), 600); return () => window.clearTimeout(timer); } }, [hasHydrated, setHasHydrated]);
  const lastChecked = useMemo(() => PRODUCTS.map((product) => product.price.lastChecked).sort().slice(-1)[0] ?? "—", []);

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"><div className="max-w-[78ch]"><p className="eyebrow mb-2 flex items-center gap-2"><SlidersHorizontal className="h-3 w-3 text-[var(--secondary)]" />{t("admin.eyebrow")}</p><h1 className="text-[clamp(28px,4.4vw,48px)] font-[650] tracking-[-.05em]">{t("admin.title")}</h1><p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t("admin.subtitle")}</p><div className="mt-3 flex flex-wrap gap-1.5"><DemoBadge compact /><span className="badge badge-warning !text-[8px]">{t("admin.localOnly")}</span></div></div><Link href="/methodology" className="btn btn-secondary btn-sm shrink-0">{t("admin.dataSources")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("admin.referenceCount")}</p><p className="mt-1 text-[26px] font-[660] tracking-[-.04em] tabular-nums">{nf(PRODUCTS.length)}</p><p className="mt-1 text-[8.5px] text-subtle">{nf(CATEGORY_IDS.length)} {t("compare.category")}</p></div>
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("admin.savedCount")}</p><p className="mt-1 text-[26px] font-[660] tracking-[-.04em] tabular-nums">{nf(savedBuilds.length)}</p><p className="mt-1 text-[8.5px] text-subtle">{t("dashboard.local")}</p></div>
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("admin.activeOverrides")}</p><p className="mt-1 text-[26px] font-[660] tracking-[-.04em] tabular-nums">{nf(Object.keys(priceOverrides).length)}</p><p className="mt-1 text-[8.5px] text-subtle">{t("admin.overrideBody")}</p></div>
        <div className="card !p-4"><p className="eyebrow !text-[8.5px]">{t("admin.lastCheck")}</p><p className="mt-1 text-[15px] font-[640] tabular-nums">{lastChecked}</p><p className="mt-1 text-[8.5px] text-subtle">{t("common.demoNote")}</p></div>
      </div>

      <div className="mt-5 space-y-4"><SourceTable /><OverrideEditor /></div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]">
        <section className="card !p-4"><div className="flex items-center justify-between gap-2"><h2 className="section-title !text-[16px]">{t("admin.catalog")}</h2><Layers className="h-4 w-4 text-subtle" /></div><p className="mt-1 text-[9.5px] leading-relaxed text-muted">{t("admin.catalogBody")}</p><div className="mt-3 grid gap-1.5 sm:grid-cols-2">{CATEGORY_IDS.map((category) => { const count = getProductsByCategory(category).length; return <div key={category} className="flex items-center justify-between gap-2 rounded-lg border border-line bg-[var(--elevated)]/40 px-2.5 py-1.5"><span className="truncate text-[9.5px] text-muted">{t("category." + category)}</span><span className="shrink-0 text-[9.5px] font-medium tabular-nums">{nf(count)}</span></div>; })}</div></section>

        <section className="card !p-4"><h2 className="section-title !text-[16px]">{t("admin.ops")}</h2><div className="mt-3 space-y-2"><OpRow icon={<Cpu className="h-3.5 w-3.5" />} title={t("admin.compat")} body={t("admin.compatBody")} status={t("admin.status.ok")} tone="success" /><OpRow icon={<Sparkles className="h-3.5 w-3.5" />} title={t("admin.smart")} body={t("admin.smartBody")} status={t("admin.status.demo")} tone="muted" /><OpRow icon={<Database className="h-3.5 w-3.5" />} title={t("admin.db")} body={t("admin.dbBody")} status={t("admin.status.open")} tone="warning" /></div></section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]"><section className="card !p-4"><div className="flex items-center gap-2"><ShieldAlert className="h-4 w-4 text-[var(--warning)]" /><h2 className="section-title !text-[16px]">{t("admin.trust")}</h2></div><p className="mt-2 text-[10px] leading-relaxed text-muted">{t("admin.trustBody")}</p></section><InfoNote tone="warning" className="!m-0"><CheckCircle2 className="me-1.5 inline h-3.5 w-3.5" />{t("common.demoNote")} {t("admin.trustBody")}</InfoNote></div>
    </div>
  );
}

function OpRow({ icon, title, body, status, tone }: { icon: React.ReactNode; title: string; body: string; status: string; tone: "success" | "muted" | "warning" }) {
  return <div className="rounded-lg border border-line bg-[var(--elevated)]/40 px-2.5 py-2"><div className="flex items-center justify-between gap-2"><div className="flex min-w-0 items-center gap-1.5"><span className="text-[var(--primary-text)]">{icon}</span><span className="truncate text-[10px] font-medium">{title}</span></div><span className={"badge !text-[7.5px] " + (tone === "success" ? "badge-success" : tone === "warning" ? "badge-warning" : "badge-muted")}>{status}</span></div><p className="mt-1 text-[8.5px] leading-relaxed text-subtle">{body}</p></div>;
}
