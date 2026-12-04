"use client";

import Link from "next/link";
import { ArrowRight, Blend, Recycle, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { PRESET_BUILDS } from "@/lib/sample-builds";
import { computePricing } from "@/lib/pricing";
import { formatMad } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui";
import type { MarketMode } from "@/lib/types";

const modes: { mode: MarketMode; icon: typeof ShieldCheck; color: string; href: string }[] = [
  { mode: "new", icon: ShieldCheck, color: "#22C55E", href: "/builder?mode=new" },
  { mode: "used", icon: Recycle, color: "#F59E0B", href: "/used" },
  { mode: "hybrid", icon: Blend, color: "#A78BFA", href: "/builder?mode=hybrid" },
];

export function HomeModes() {
  const { t, locale } = useI18n();

  const rangeFor = (mode: MarketMode) => {
    const totals = PRESET_BUILDS.filter((preset) => preset.mode === mode).map((preset) => computePricing(preset.components, mode, {}, preset.budget ?? null).total);
    if (totals.length === 0) return "—";
    return formatMad(Math.min(...totals), locale) + " – " + formatMad(Math.max(...totals), locale);
  };

  return (
    <section className="container-page pt-16 lg:pt-20">
      <SectionHeading title={t("home.modes.title")} description={t("home.modes.subtitle")} />
      <div className="grid gap-4 lg:grid-cols-3">
        {modes.map(({ mode, icon: Icon, color, href }) => {
          const good = [t("home.modes." + mode + ".good.1"), t("home.modes." + mode + ".good.2")];
          const care = [t("home.modes." + mode + ".care.1"), t("home.modes." + mode + ".care.2")];
          return (
            <Link key={mode} href={href} className="card card-interactive group flex flex-col">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border" style={{ color, borderColor: color + "3d", background: color + "14" }}><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                <ArrowRight className="h-4 w-4 text-subtle transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-[16px] font-[630] tracking-[-.025em]">{t("mode." + mode)}</h3>
              <p className="mt-1.5 min-h-[54px] text-[11.5px] leading-relaxed text-muted">{t("mode." + mode + ".desc")}</p>
              <div className="mt-4 space-y-2 border-t border-line pt-4">
                <p className="text-[9px] uppercase tracking-wider text-[var(--success)]">{t("home.modes.good.label")}</p>
                <ul className="space-y-1 text-[11px] text-muted">{good.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-[var(--success)]">+</span>{item}</li>)}</ul>
                <p className="pt-2 text-[9px] uppercase tracking-wider text-[var(--warning)]">{t("home.modes.care.label")}</p>
                <ul className="space-y-1 text-[11px] text-muted">{care.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-[var(--warning)]">!</span>{item}</li>)}</ul>
              </div>
              <p className="mt-4 border-t border-line pt-3 text-[10.5px] text-subtle">{t("common.typicalRange")} · <span className="font-medium text-foreground">{rangeFor(mode)}</span></p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
