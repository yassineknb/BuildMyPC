"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, GitCompareArrows } from "lucide-react";
import { getProduct } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { useBuildStore } from "@/lib/store";
import { CATEGORY_IDS } from "@/lib/types";
import type { CategoryId } from "@/lib/types";
import { CompareSelector } from "./selector";
import { CompareTable } from "./table";

export function CompareWorkspace() {
  const { t } = useI18n();
  const params = useSearchParams();
  const components = useBuildStore((state) => state.current.components);
  const overrides = useBuildStore((state) => state.priceOverrides);
  const [category, setCategory] = useState<CategoryId>("gpu");
  const [selected, setSelected] = useState<string[]>([]);
  const applied = useRef(false);

  useEffect(() => {
    if (applied.current) return;
    applied.current = true;
    const rawCategory = params.get("category");
    if (rawCategory && CATEGORY_IDS.includes(rawCategory as CategoryId)) setCategory(rawCategory as CategoryId);
    const ids = (params.get("ids") ?? "").split(",").map((id) => getProduct(id)).filter((product): product is NonNullable<ReturnType<typeof getProduct>> => Boolean(product));
    if (ids.length > 0) { setCategory(ids[0].category); setSelected(ids.slice(0, 4).map((product) => product.id)); }
  }, [params]);

  const products = selected.flatMap((id) => { const product = getProduct(id); return product && product.category === category ? [product] : []; });

  const toggle = (id: string) => setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length >= 4 ? current : [...current, id]);
  const changeCategory = (next: CategoryId) => { setCategory(next); setSelected([]); };

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"><div><p className="eyebrow mb-2">{t("compare.eyebrow")}</p><h1 className="max-w-[24ch] text-[clamp(28px,4vw,44px)] font-[650] tracking-[-.05em]">{t("compare.title")}</h1><p className="mt-3 max-w-[70ch] text-[12.5px] leading-relaxed text-muted">{t("compare.subtitle")}</p></div><Link href="/builds/compare" className="btn btn-secondary btn-sm shrink-0">{t("builds.eyebrow")}<ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" /></Link></div>
      <div className="space-y-4">
        <CompareSelector category={category} selected={selected} overrides={overrides} onCategory={changeCategory} onToggle={toggle} />
        <div className="flex flex-wrap items-center justify-between gap-2"><p className="flex items-center gap-1.5 text-[10px] text-subtle"><GitCompareArrows className="h-3 w-3" />{t("compare.demo")}</p>{selected.length > 0 && <button type="button" onClick={() => setSelected([])} className="btn btn-ghost btn-sm !h-8 !min-h-0 !text-[10px]">{t("compare.clear")}</button>}</div>
        <CompareTable products={products} category={category} components={components} overrides={overrides} onRemove={(id) => setSelected((current) => current.filter((item) => item !== id))} />
      </div>
    </div>
  );
}
