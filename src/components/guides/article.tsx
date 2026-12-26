"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Clock, ShieldAlert } from "lucide-react";
import {guidesFor} from "@/lib/guides/translations";
import { useI18n } from "@/lib/i18n";
import { DemoBadge, InfoNote } from "@/components/ui";

export function GuideArticle({ slug }: { slug: string }) {
  const { t, locale, nf } = useI18n();
  const GUIDES=guidesFor(locale);const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) {
    return <div className="container-page py-16 text-center"><BookOpen className="mx-auto h-6 w-6 text-subtle" /><h1 className="mt-3 text-[22px] font-[650] tracking-[-.04em]">{t("guides.notFound")}</h1><p className="mx-auto mt-2 max-w-[48ch] text-[11px] leading-relaxed text-muted">{t("guides.notFoundBody")}</p><Link href="/guides" className="btn btn-secondary btn-sm mt-4">{t("guides.back")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div>;
  }
  const related = GUIDES.filter((item) => item.slug !== guide.slug && (item.category === guide.category || item.level === guide.level)).slice(0, 2);
  return (
    <div className="container-page py-8">
      <Link href="/guides" className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[13px]"><ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />{t("guides.back")}</Link>
      <header className="mt-4 max-w-[78ch]"><div className="flex flex-wrap items-center gap-1.5"><span className="badge badge-muted !text-[13px]" style={{ borderInlineStart: "3px solid "+guide.accent }}>{guide.category}</span><span className="badge badge-muted !text-[13px]">{t("guides.level." + guide.level)}</span></div><h1 className="mt-3 text-[clamp(28px,4.4vw,46px)] font-[650] leading-[1.05] tracking-[-.05em]">{guide.title}</h1><p className="mt-3 text-[16px] leading-relaxed text-muted">{guide.excerpt}</p><div className="mt-3 flex flex-wrap items-center gap-3 text-[9px] text-subtle"><span className="flex items-center gap-1"><Clock className="h-3 w-3" />{t("guides.readTime", { minutes: nf(guide.minutes) })}</span><span>{t("guides.updated", { date: guide.updatedAt })}</span></div></header>

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="space-y-4">{guide.sections.map((section) => <section key={section.heading} className="card !p-5"><h2 className="text-[17px] font-[640] tracking-[-.03em]">{section.heading}</h2><div className="mt-2.5 space-y-2">{section.body.map((paragraph) => <p key={paragraph.slice(0, 32)} className="text-[16px] leading-relaxed text-muted">{paragraph}</p>)}</div>{section.bullets && section.bullets.length > 0 && <ul className="mt-3 space-y-1.5">{section.bullets.map((bullet) => <li key={bullet.slice(0, 32)} className="flex items-start gap-2 rounded-lg border border-line bg-[var(--elevated)]/40 px-2.5 py-1.5 text-[15px] leading-relaxed text-muted"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--primary)]" />{bullet}</li>)}</ul>}</section>)}</article>
        <aside className="space-y-3 lg:sticky lg:top-20"><div className="card !p-4"><p className="eyebrow !text-[13px]">{t("guides.ctaTitle")}</p><p className="mt-1.5 text-[10px] leading-relaxed text-muted">{t("guides.ctaBody")}</p><Link href="/builder" className="btn btn-primary btn-sm mt-3 w-full !text-[13px]">{t("guides.cta")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div><div className="card !p-4"><p className="eyebrow !text-[13px]">{t("guides.related")}</p><div className="mt-2 space-y-1.5">{related.map((item) => <Link key={item.slug} href={"/guides/" + item.slug} className="block rounded-lg border border-line bg-[var(--elevated)]/40 px-2.5 py-2 hover:border-[var(--border-strong)]"><span className="block text-[10px] font-medium leading-snug">{item.title}</span><span className="mt-0.5 block text-[8px] text-subtle">{t("guides.readTime",{minutes:item.minutes})} · {t("guides.level." + item.level)}</span></Link>)}</div></div><InfoNote tone="warning"><ShieldAlert className="me-1.5 inline h-3.5 w-3.5" />{t("guides.note")}</InfoNote></aside>
      </div>
      <p className="mt-5 text-[9px] leading-relaxed text-subtle" dir={locale === "ar" ? "rtl" : "ltr"}>{t("home.guides.note")}</p>
    </div>
  );
}
