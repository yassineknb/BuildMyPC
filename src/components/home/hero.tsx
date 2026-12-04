"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { PRESET_BUILDS } from "@/lib/sample-builds";
import { computePricing } from "@/lib/pricing";
import { PcVisual } from "@/components/pc-visual";
import { DemoBadge } from "@/components/ui";

export function HomeHero() {
  const { t, locale } = useI18n();
  const showcase = PRESET_BUILDS[1];
  const pricing = computePricing(showcase.components, showcase.mode, {}, showcase.budget ?? null);

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-[1.04fr_.96fr] lg:py-24">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--surface)_62%,transparent)] py-1.5 pe-4 ps-1.5 text-[11px] font-medium text-muted">
            <span className="flex items-center gap-1.5 rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-[var(--primary-text)]"><Sparkles className="h-3 w-3" aria-hidden="true" />{t("home.eyebrow")}</span>
            <span className="hidden sm:inline">2026 · MAD · 13 catégories</span>
          </div>
          <h1 className="text-balance text-[clamp(38px,6.2vw,74px)] font-[660] leading-[.98] tracking-[-0.06em]">
            {t("home.title.a")}<br /><span className="gradient-text">{t("home.title.b")}</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-[14.5px] leading-relaxed text-muted">{t("home.subtitle")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/builder" className="btn btn-primary btn-lg group">
              {t("home.cta.build")}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link href="/smart-build" className="btn btn-secondary btn-lg"><Sparkles className="h-4 w-4 text-[var(--secondary)]" aria-hidden="true" />{t("home.cta.smart")}</Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[11.5px] text-muted">
            <li className="flex items-center gap-2"><Wallet className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />{t("home.trust.mad")}</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />{t("home.trust.local")}</li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />{t("home.trust.compat")}</li>
          </ul>
        </div>

        <div className="relative -mx-4 sm:mx-0">
          <div className="absolute inset-x-10 top-8 h-72 rounded-full bg-[var(--primary)] opacity-[.12] blur-[90px]" aria-hidden="true" />
          <PcVisual className="relative mx-auto w-full max-w-[500px] drop-shadow-2xl" />
          <div className="absolute -bottom-2 left-0 w-[210px] rounded-2xl border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-3.5 shadow-2xl backdrop-blur-xl sm:left-2">
            <div className="flex items-center justify-between"><span className="eyebrow !text-[9px]">Créateur 1440p</span><DemoBadge compact /></div>
            <p className="mt-2 text-[22px] font-[660] tracking-[-.03em]">{formatMad(pricing.total, locale)}</p>
            <div className="mt-2 flex items-center justify-between text-[10px] text-muted"><span className="flex items-center gap-1"><Cpu className="h-3 w-3" />Ryzen 7 + RTX 4070S</span><span className="badge badge-success">98 / 100</span></div>
          </div>
          <div className="absolute -top-1 right-0 hidden items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[10px] text-muted shadow-xl sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[var(--success)]" />Composants vérifiés entre eux
          </div>
          <p className="mt-3 text-center text-[9.5px] text-subtle">{t("home.visual.caption")}</p>
        </div>
      </div>
    </section>
  );
}
