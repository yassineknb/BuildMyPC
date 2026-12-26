"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, Database, ShieldAlert } from "lucide-react";
import { useI18n, formatMad } from "@/lib/i18n";
import { DATA_SOURCES } from "@/lib/data/products";
import { DemoBadge } from "@/components/ui";

function PriceTeaser() {
  const { t, locale } = useI18n();
  return (
    <div className="card overflow-hidden">
      <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
        <div><p className="eyebrow !text-[9px]">NVIDIA GeForce RTX 4060</p><p className="mt-1 text-[12px] text-muted">{t("home.teaser.demoChart")}</p></div>
        <DemoBadge compact />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-line bg-[var(--elevated)]/45 p-3"><p className="text-[9.5px] text-subtle">{t("home.teaser.newRange")}</p><p className="mt-1.5 text-[17px] font-[650] tracking-[-.03em]">{formatMad(3800, locale)}</p></div>
        <div className="rounded-xl border border-[color-mix(in_srgb,var(--warning)_24%,transparent)] bg-[var(--warning-soft)] p-3"><p className="text-[9.5px] text-[color-mix(in_srgb,var(--warning)_75%,var(--muted))]">{t("home.teaser.usedRange")}</p><p className="mt-1.5 text-[17px] font-[650] tracking-[-.03em]">{formatMad(2650, locale)}</p></div>
      </div>
      <svg viewBox="0 0 340 120" className="mt-5 w-full" role="img" aria-label={t("home.teaser.demoChart")}>
        <defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#6366F1" stopOpacity=".28" /><stop offset="1" stopColor="#6366F1" stopOpacity="0" /></linearGradient></defs>
        <g stroke="var(--border)" strokeDasharray="3 5"><path d="M8 32h324M8 64h324M8 96h324" /></g>
        <path d="M8 78C38 74 50 56 76 58s38 20 62 12 34-28 62-26 36 16 62 8 32-24 62-22v78H8Z" fill="url(#chartFill)" />
        <path d="M8 78C38 74 50 56 76 58s38 20 62 12 34-28 62-26 36 16 62 8 32-24 62-22" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
        <circle cx="332" cy="30" r="4" fill="#22D3EE" stroke="#090D14" strokeWidth="2" />
      </svg>
      <div className="mt-1 flex justify-between text-[9px] text-subtle"><span>2025</span><span>2026</span><span>{t("home.teaser.estimate")}</span></div>
    </div>
  );
}

const statusTone: Record<string, string> = { demo: "badge-muted", "not-connected": "badge-danger", "manual-only": "badge-warning", "needs-review": "badge-warning" };

export function PriceTrust() {
  const { t } = useI18n();
  return (
    <section className="container-page pt-16 lg:pt-24" data-reveal>
      <div className="grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-center">
        <div>
          <p className="eyebrow mb-3 flex items-center gap-2"><BarChart3 className="h-3 w-3 text-[var(--secondary)]" />Transparence</p>
          <h2 className="text-balance text-[clamp(26px,3.4vw,40px)] font-[650] tracking-[-.045em]">{t("home.prices.title")}</h2>
          <p className="mt-4 max-w-[56ch] text-[13px] leading-relaxed text-muted">{t("home.prices.text")}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href="/methodology" className="btn btn-secondary btn-sm">{t("home.prices.cta")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link>
            <span className="badge badge-warning"><ShieldAlert className="h-3 w-3" />{t("common.demoBadge")}</span>
          </div>
          <div className="mt-8">
            <p className="eyebrow mb-3">{t("home.sources.title")}</p>
            <div className="space-y-2">
              {DATA_SOURCES.map((source) => (
                <div key={source.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-[var(--surface)] px-3.5 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5"><Database className="h-3.5 w-3.5 shrink-0 text-subtle" aria-hidden="true" /><span className="truncate text-[11.5px] font-medium">{source.name}</span></div>
                  <span className={"badge " + (statusTone[source.status] ?? "badge-muted")}>{t("source.status." + source.status)}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 max-w-[60ch] text-[10px] leading-relaxed text-subtle">{t("home.sources.text")}</p>
          </div>
        </div>
        <PriceTeaser />
      </div>
    </section>
  );
}
