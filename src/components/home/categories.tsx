"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/lib/catalog";
import { CATEGORY_META } from "@/lib/catalog";
import { useI18n, formatMad } from "@/lib/i18n";
import { CategoryIcon } from "@/components/category-icon";
import { SectionHeading } from "@/components/ui";
import type { CategoryId } from "@/lib/types";

const ORDER: CategoryId[] = ["cpu", "gpu", "motherboard", "ram", "storage", "psu", "cooler", "case", "fans", "monitor", "keyboard", "mouse", "networking"];

export function HomeCategories() {
  const { t, locale } = useI18n();
  return (
    <section className="container-page pt-16 lg:pt-20">
      <SectionHeading title={t("home.categories.title")} description={t("home.categories.subtitle")} action={<Link href="/catalog" className="btn btn-secondary btn-sm hidden sm:inline-flex">{t("home.categories.cta")}<ArrowUpRight className="h-3.5 w-3.5 rtl:rotate-90" /></Link>} />
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {ORDER.map((category) => {
          const products = PRODUCTS.filter((product) => product.category === category);
          const meta = CATEGORY_META[category];
          const prices = products.map((product) => product.price.newPrice).filter((value): value is number => typeof value === "number" && value > 0);
          return (
            <Link key={category} href={"/catalog?category=" + category} className="card card-interactive group !p-3.5">
              <div className="flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-[var(--elevated)] text-[var(--primary-text)] transition-colors group-hover:border-[var(--primary)]/40"><CategoryIcon category={category} className="h-4 w-4" /></span>
                <ArrowUpRight className="h-3 w-3 text-subtle opacity-0 transition-opacity group-hover:opacity-100 rtl:rotate-90" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-[12.5px] font-[620] tracking-[-.01em]">{t("category." + category)}</h3>
              <p className="mt-0.5 text-[9.5px] text-subtle">{products.length} {t("common.parts")}{meta.required ? "" : " · " + t("common.optional")}</p>
              <p className="mt-2.5 border-t border-line pt-2 text-[10.5px] text-muted">{t("common.from")} <span className="font-semibold text-foreground">{prices.length ? formatMad(Math.min(...prices), locale) : t("common.priceUnavailable")}</span></p>
            </Link>
          );
        })}
      </div>
      <div className="mt-4 sm:hidden"><Link href="/catalog" className="btn btn-secondary w-full">{t("home.categories.cta")}</Link></div>
    </section>
  );
}
