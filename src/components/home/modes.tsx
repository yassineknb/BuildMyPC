"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Blend, Recycle, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { PRESET_BUILDS } from "@/lib/sample-builds";
import { computePricing } from "@/lib/pricing";
import { formatMad } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui";
import { useTilt } from "./tilt";
import type { MarketMode } from "@/lib/types";

const modes: { mode: MarketMode; icon: typeof ShieldCheck; color: string; href: string; image: string }[] = [
  { mode: "new", icon: ShieldCheck, color: "#67e8a5", href: "/builder?mode=new", image: "/images/new.webp" },
  { mode: "used", icon: Recycle, color: "#e9b48c", href: "/used", image: "/images/used.webp" },
  { mode: "hybrid", icon: Blend, color: "#a9b4ff", href: "/builder?mode=hybrid", image: "/images/hero-pc.webp" },
];

export function HomeModes() {
  const { t, locale } = useI18n();
  const tilt = useTilt(6);

  const rangeFor = (mode: MarketMode) => {
    const totals = PRESET_BUILDS.filter((preset) => preset.mode === mode).map((preset) => computePricing(preset.components, mode, {}, preset.budget ?? null).total);
    if (totals.length === 0) return "—";
    return formatMad(Math.min(...totals), locale) + " – " + formatMad(Math.max(...totals), locale);
  };

  return (
    <section className="container-page pt-16 lg:pt-24" data-reveal>
      <SectionHeading title={t("home.modes.title")} description={t("home.modes.subtitle")} />
      <div className="grid gap-4 lg:grid-cols-3">
        {modes.map(({ mode, icon: Icon, color, href, image }, index) => {
          const good = [t("home.modes." + mode + ".good.1"), t("home.modes." + mode + ".good.2")];
          const care = [t("home.modes." + mode + ".care.1"), t("home.modes." + mode + ".care.2")];
          return (
            <Link key={mode} href={href} className="card mode-card tilt group" onPointerMove={tilt.onMove} onPointerLeave={tilt.onLeave} style={tilt.style}>
              <div className="mode-card__media">
                <Image src={image} alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" />
                <span className="mode-card__index">0{index + 1} / {t("mode." + mode)}</span>
              </div>
              <div className="mode-card__body">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border" style={{ color, borderColor: color + "3d", background: color + "14" }}><Icon className="h-4 w-4" aria-hidden="true" /></span>
                  <ArrowUpRight className="h-4 w-4 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:rotate-90" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-[17px] font-[630] tracking-[-.03em]">{t("mode." + mode)}</h3>
                <p className="mt-1.5 min-h-[54px] text-[11.5px] leading-relaxed text-muted">{t("mode." + mode + ".desc")}</p>
                <div className="mt-4 space-y-2 border-t border-line pt-4">
                  <p className="text-[9px] uppercase tracking-wider text-[var(--success)]">{t("home.modes.good.label")}</p>
                  <ul className="space-y-1 text-[11px] text-muted">{good.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-[var(--success)]">+</span>{item}</li>)}</ul>
                  <p className="pt-2 text-[9px] uppercase tracking-wider text-[var(--warning)]">{t("home.modes.care.label")}</p>
                  <ul className="space-y-1 text-[11px] text-muted">{care.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-[var(--warning)]">!</span>{item}</li>)}</ul>
                </div>
                <p className="mt-4 border-t border-line pt-3 text-[10.5px] text-subtle">{t("common.typicalRange")} · <span className="font-medium text-foreground">{rangeFor(mode)}</span></p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
