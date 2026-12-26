"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/lib/catalog";
import { CATEGORY_META } from "@/lib/catalog";
import { useI18n, formatMad } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui";
import type { CategoryId } from "@/lib/types";

const ORDER: CategoryId[] = ["cpu", "gpu", "motherboard", "ram", "storage", "psu", "cooler", "case", "fans", "monitor", "keyboard", "mouse", "networking"];
const ATLAS_IMAGE = "/images/atlas.webp";

export function HomeCategories() {
  const { t, locale } = useI18n();
  return (
    <section className="container-page pt-16 lg:pt-24" data-reveal>
      <SectionHeading title={t("home.categories.title")} description={t("home.categories.subtitle")} action={<Link href="/catalog" className="btn btn-secondary btn-sm hidden sm:inline-flex">{t("home.categories.cta")}<ArrowUpRight className="h-3.5 w-3.5 rtl:rotate-90" /></Link>} />
      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <Link href="/catalog" className="category-atlas group glow-edge">
          <Image src={ATLAS_IMAGE} alt={t("home.categories.alt")} fill sizes="(max-width: 1024px) 100vw, 40vw" />
          <div className="category-atlas__content">
            <p className="image-frame__eyebrow">{t("catalog.eyebrow")}</p>
            <p className="category-atlas__title">{t("home.categories.atlas.a")}<br />{t("home.categories.atlas.b")}</p>
            <span className="category-atlas__cta">{t("home.categories.cta")}<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:rotate-90" aria-hidden="true" /></span>
          </div>
        </Link>
        <div className="category-list">
          {ORDER.map((category, index) => {
            const products = PRODUCTS.filter((product) => product.category === category);
            const meta = CATEGORY_META[category];
            const prices = products.map((product) => product.price.newPrice).filter((value): value is number => typeof value === "number" && value > 0);
            return (
              <Link key={category} href={"/catalog?category=" + category} className="category-row group">
                <span className="category-row__index">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <span className="category-row__name block">{t("category." + category)}</span>
                  <span className="category-row__meta">{products.length} {t("common.parts")}{meta.required ? "" : " · " + t("common.optional")}</span>
                </span>
                <span className="category-row__price">
                  {prices.length ? formatMad(Math.min(...prices), locale) : t("common.priceUnavailable")}
                  <ArrowUpRight className="category-row__arrow h-3 w-3 rtl:rotate-90" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="mt-4 sm:hidden"><Link href="/catalog" className="btn btn-secondary w-full">{t("home.categories.cta")}</Link></div>
    </section>
  );
}
