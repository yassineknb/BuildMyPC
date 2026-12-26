"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileCheck2, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {guidesFor} from "@/lib/guides/translations";
import { SectionHeading } from "@/components/ui";

export function UsedTeaser() {
  const { t,locale } = useI18n();
  return (
    <section className="container-page pt-16 lg:pt-24" data-reveal>
      <div className="relative overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-9">
        <div className="absolute -end-16 -top-16 h-56 w-56 rounded-full bg-[var(--warning)] opacity-[.08] blur-3xl" aria-hidden="true" />
        <div className="relative grid gap-7 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <p className="eyebrow mb-3 text-[var(--warning)]">{t("nav.used")}</p>
            <h2 className="text-[clamp(23px,3vw,33px)] font-[650] tracking-[-.04em]">{t("home.used.title")}</h2>
            <p className="mt-3 max-w-[58ch] text-[12.5px] leading-relaxed text-muted">{t("home.used.text")}</p>
            <Link href="/used" className="btn btn-secondary mt-5">{t("home.used.cta")}<ArrowUpRight className="h-4 w-4 rtl:rotate-90" /></Link>
          </div>
          <ol className="space-y-2.5">
            {["Estimer la valeur de référence", "Comparer le prix demandé", "Vérifier l'état et la garantie", "Décider avec les risques visibles"].map((step, index) => (
              <li key={step} className="flex items-center gap-3 rounded-xl border border-line bg-[var(--elevated)]/45 px-3.5 py-2.5 text-[11.5px] text-muted"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--warning-soft)] text-[10px] font-bold text-[var(--warning)]">0{index + 1}</span>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function GuidesTeaser() {
  const { t,locale } = useI18n();
  const GUIDES=guidesFor(locale);const featured = [GUIDES[0], GUIDES[1], GUIDES[4]];
  return (
    <section className="container-page pt-16 lg:pt-24" data-reveal>
      <SectionHeading title={t("home.guides.title")} description={t("home.guides.subtitle")} action={<Link href="/guides" className="btn btn-ghost btn-sm hidden sm:inline-flex">{t("home.guides.cta")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link>} />
      <div className="grid gap-4 lg:grid-cols-3">
        {featured.map((guide) => (
          <Link key={guide.slug} href={"/guides/" + guide.slug} className="card card-interactive group flex flex-col !p-0">
            <div className="h-1.5 rounded-t-[18px]" style={{ background: "linear-gradient(90deg," + guide.accent + "," + guide.accent + "22)" }} />
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2"><span className="badge" style={{ color: "var(--text)", background: guide.accent + "16" }}>{guide.category}</span><span className="text-[9.5px] text-subtle">{guide.minutes} {t("home.guides.read")}</span></div>
              <h3 className="mt-3 text-[14.5px] font-[630] leading-snug tracking-[-.02em]">{guide.title}</h3>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">{guide.excerpt}</p>
              <div className="mt-auto flex items-center justify-between border-t border-line pt-3.5 mt-4 text-[10px] text-subtle"><span className="flex items-center gap-1.5"><FileCheck2 className="h-3 w-3" />{t("home.guides.level." + guide.level)}</span><ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:rotate-90" /></div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FinalCta() {
  const { t,locale } = useI18n();
  return (
    <section className="container-page pt-16 lg:pt-24" data-reveal>
      <div className="relative overflow-hidden rounded-[26px] border border-[var(--border-strong)] px-6 py-12 text-center sm:px-10 lg:py-16" style={{ background: "radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--primary) 22%, var(--surface)) 0%, var(--surface) 62%)" }}>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--primary)]/60 to-transparent" aria-hidden="true" />
        <Sparkles className="mx-auto h-6 w-6 text-[var(--secondary)]" aria-hidden="true" />
        <h2 className="mx-auto mt-4 max-w-2xl text-balance text-[clamp(27px,4vw,42px)] font-[650] tracking-[-.05em]">{t("home.final.title")}</h2>
        <p className="mx-auto mt-3 max-w-xl text-[12.5px] leading-relaxed text-muted">{t("home.final.text")}</p>
        <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
          <Link href="/builder" className="btn btn-primary btn-lg">{t("home.cta.build")}<ArrowRight className="h-4 w-4 rtl:rotate-180" /></Link>
          <Link href="/smart-build" className="btn btn-secondary btn-lg">{t("home.cta.smart")}</Link>
        </div>
        <p className="mt-6 text-[10px] text-subtle">{t("common.estimatedNote")}</p>
      </div>
    </section>
  );
}
