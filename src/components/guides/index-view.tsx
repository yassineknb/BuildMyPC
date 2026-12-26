"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";
import {guidesFor} from "@/lib/guides/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function GuidesIndex() {
  const { t,locale } = useI18n();
  const search={en:"Search guides",fr:"Rechercher un guide",ar:"ابحث في الأدلة"}[locale];const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const GUIDES=useMemo(()=>guidesFor(locale),[locale]);const GUIDE_CATEGORIES=Array.from(new Set(GUIDES.map(g=>g.category)));
 const guides = useMemo(() => GUIDES.filter((guide) => (!GUIDE_CATEGORIES.includes(category) || category === "all" || guide.category === category) && (!query.trim() || (guide.title + " " + guide.excerpt).toLowerCase().includes(query.trim().toLowerCase()))), [GUIDES,category, query]);

  return (
    <div className="container-page py-8">
      <div className="mb-6 max-w-[78ch]"><p className="eyebrow mb-2 flex items-center gap-2"><BookOpen className="h-3 w-3 text-[var(--secondary)]" />{t("home.guides.eyebrow")}</p><h1 className="text-[clamp(28px,4.4vw,48px)] font-[650] tracking-[-.05em]">{t("home.guides.title")}</h1><p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t("home.guides.subtitle")}</p></div>
      <section className="card !p-4"><div className="grid gap-2 sm:grid-cols-[1fr_240px]"><label><span className="label">{search}</span><div className="relative"><Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={search} className="input !ps-8 !text-[11px]" /></div></label><label><span className="label">{t("compare.category")}</span><select value={GUIDE_CATEGORIES.includes(category)?category:"all"} onChange={(event) => setCategory(event.target.value)} className="select !text-[11px]"><option value="all">{t("common.all")}</option>{GUIDE_CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}</select></label></div></section>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{guides.map((guide) => <Link key={guide.slug} href={"/guides/" + guide.slug} className="card card-interactive flex flex-col !p-4" style={{ borderTopColor: guide.accent, borderTopWidth: 2 }}><span className="badge badge-muted !text-[8px] w-fit">{guide.category}</span><h2 className="mt-3 text-[15px] font-[640] leading-snug tracking-[-.03em]">{guide.title}</h2><p className="mt-2 line-clamp-3 text-[10.5px] leading-relaxed text-muted">{guide.excerpt}</p><div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-2.5 text-[8.5px] text-subtle"><span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5" />{t("guides.readTime",{minutes:guide.minutes})} · {t("guides.level."+guide.level)}</span><ArrowRight className="h-3 w-3 rtl:rotate-180" /></div></Link>)}</div>
      {guides.length === 0 && <div className="mt-4 rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-16 text-center"><Search className="mx-auto h-5 w-5 text-subtle" /><p className="mt-2 text-[12px] font-medium">{t("guides.empty")}</p></div>}
      <p className="mt-5 text-[9px] leading-relaxed text-subtle">{t("home.guides.note")}</p>
    </div>
  );
}
