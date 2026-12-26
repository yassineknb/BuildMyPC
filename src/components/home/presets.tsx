"use client";

import Link from "next/link";
import { AlertTriangle, ArrowUpRight, Box, CheckCircle2, Layers } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { PRESET_BUILDS } from "@/lib/sample-builds";
import { computePricing } from "@/lib/pricing";
import { DemoBadge, SectionHeading } from "@/components/ui";

export function HomePresets() {
  const { t, locale } = useI18n();
  return (
    <section className="container-page py-4 lg:py-8" data-reveal>
      <SectionHeading title={t("home.presets.title")} description={t("home.presets.subtitle")} action={<Link href="/catalog" className="btn btn-ghost btn-sm hidden sm:inline-flex">{t("common.viewAll")}<ArrowUpRight className="h-3.5 w-3.5 rtl:rotate-90" /></Link>} />
      <div className="stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PRESET_BUILDS.map((build) => {
          const pricing = computePricing(build.components, build.mode, {}, build.budget ?? null);
          const withinBudget = build.budget == null || pricing.total <= build.budget;
          return (
            <Link key={build.id} href={"/builder?preset=" + build.id} className="card card-interactive group relative flex flex-col overflow-hidden !p-0">
              <div className="relative h-28 overflow-hidden border-b border-line" style={{ background: "linear-gradient(145deg," + build.accent + "1a, transparent 70%)" }}>
                <div className="absolute -right-5 -top-8 h-32 w-32 rounded-full opacity-20 blur-2xl" style={{ background: build.accent }} />
                <svg viewBox="0 0 200 110" className="absolute inset-0 h-full w-full opacity-70" aria-hidden="true">
                  <g stroke={build.accent} fill="none" strokeOpacity=".55">
                    <rect x="118" y="16" width="52" height="82" rx="8" /><rect x="124" y="23" width="40" height="68" rx="5" strokeOpacity=".25" />
                    <circle cx="144" cy="44" r="9" /><circle cx="144" cy="68" r="9" /><rect x="130" y="80" width="28" height="5" rx="2" />
                  </g>
                  <g fill={build.accent} opacity=".8"><circle cx="144" cy="44" r="2" /><circle cx="144" cy="68" r="2" /></g>
                  <g stroke={build.accent} strokeOpacity=".15" fill="none"><path d="M0 88h118M0 70h100M0 52h80" /></g>
                </svg>
                {build.public && <span className="absolute left-3 top-3 badge" style={{ background: build.accent + "1c", color: build.accent }}>{t("common.demoEstimate")}</span>}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2"><h3 className="text-[15px] font-[640] tracking-[-.02em]">{build.name}</h3><ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:rotate-90" /></div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">{build.tagline}</p>
                <div className="mt-3 flex flex-wrap gap-1.5"><span className="badge badge-muted"><Box className="h-2.5 w-2.5" />{t("mode." + build.mode)}</span>{Object.keys(build.components).length > 0 && <span className="badge badge-muted">{Object.keys(build.components).length} {t("common.parts")}</span>}</div>
                <div className="mt-auto flex items-end justify-between gap-2 pt-4">
                  <div><p className="text-[9.5px] uppercase tracking-wider text-subtle">{t("common.total")}</p><p className="mt-0.5 text-[16px] font-[660] tracking-[-.03em]">{formatMad(pricing.total, locale)}</p></div>
                  <span className={"flex items-center gap-1 text-[9.5px] " + (withinBudget ? "text-[var(--success)]" : "text-[var(--warning)]")}>{withinBudget ? <CheckCircle2 className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}{withinBudget ? t("common.withinBudget") : t("common.overBudget")}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-[color-mix(in_srgb,var(--surface)_55%,transparent)] px-4 py-2.5 text-[10.5px] text-subtle">
        <span className="flex items-center gap-2"><Layers className="h-3.5 w-3.5" />{t("home.presets.note")}</span>
        <DemoBadge compact />
      </div>
    </section>
  );
}