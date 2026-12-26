"use client";

import Link from "next/link";
import { ArrowRight, Star, X } from "lucide-react";
import { analyzeCompatibility } from "@/lib/compatibility";
import { useI18n, formatMad } from "@/lib/i18n";
import { effectivePrice, resolveParts } from "@/lib/pricing";
import { productOverallScore } from "@/lib/performance";
import { keySpecs } from "@/lib/specs";
import { CategoryIcon } from "@/components/category-icon";
import type { CategoryId, PriceOverride, Product } from "@/lib/types";

export function CompareTable({ products, category, components, overrides, onRemove }: { products: Product[]; category: CategoryId; components: Record<string, { productId: string; condition: "new" | "used" } | undefined>; overrides: Record<string, PriceOverride>; onRemove: (id: string) => void }) {
  const { t, locale, nf } = useI18n();
  if (products.length < 2) {
    return <div className="rounded-2xl border border-dashed border-[var(--border-strong)] px-6 py-16 text-center"><Star className="mx-auto h-6 w-6 text-subtle" /><p className="mt-3 text-[13px] font-medium">{t("compare.empty")}</p></div>;
  }
  const base = { ...components };
  delete base[category];
  const baseParts = resolveParts(base);
  const labels = keySpecs(products[0],locale).map((spec) => spec.label);
  const specValue = (product: Product, label: string) => keySpecs(product,locale).find((spec) => spec.label === label)?.value ?? "—";

  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-[var(--surface)]">
      <table className="w-full min-w-[720px] border-collapse text-start">
        <thead><tr className="border-b border-line"><th className="sticky start-0 z-10 bg-[var(--surface)] p-3 text-start text-[9px] uppercase tracking-wider text-subtle">{t("compare.spec")}</th>{products.map((product) => <th key={product.id} className="min-w-[180px] border-s border-line p-3 text-start align-top"><div className="flex items-start justify-between gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-[var(--elevated)]" style={{ color: product.color }}><CategoryIcon category={product.category} className="h-3.5 w-3.5" /></span><button type="button" onClick={() => onRemove(product.id)} className="rounded p-1 text-subtle hover:text-[var(--danger)]" aria-label={t("compare.remove")}><X className="h-3.5 w-3.5" /></button></div><Link href={"/catalog/" + product.slug} className="mt-2 block text-[11.5px] font-[630] leading-snug tracking-[-.02em] hover:text-[var(--primary-text)]">{product.name}</Link><p className="mt-0.5 text-[8.5px] text-subtle">{product.brand}</p></th>)}</tr></thead>
        <tbody>
          <tr className="border-b border-line"><th className="sticky start-0 bg-[var(--surface)] p-3 text-start text-[10px] font-medium text-muted">{t("compare.priceNew")}</th>{products.map((product) => { const value = effectivePrice(product, "new", overrides); return <td key={product.id} className="border-s border-line p-3 text-[12px] font-[640] tabular-nums">{value !== null ? formatMad(value, locale) : "—"}</td>; })}</tr>
          <tr className="border-b border-line"><th className="sticky start-0 bg-[var(--surface)] p-3 text-start text-[10px] font-medium text-muted">{t("compare.priceUsed")}</th>{products.map((product) => { const value = effectivePrice(product, "used", overrides); return <td key={product.id} className="border-s border-line p-3 text-[11px] tabular-nums text-[var(--warning)]">{value !== null ? formatMad(value, locale) : "—"}</td>; })}</tr>
          <tr className="border-b border-line"><th className="sticky start-0 bg-[var(--surface)] p-3 text-start text-[10px] font-medium text-muted">{t("compare.performance")}</th>{products.map((product) => <td key={product.id} className="border-s border-line p-3"><span className="text-[12px] font-[640] tabular-nums">{productOverallScore(product)}</span><span className="text-[9px] text-subtle">/100</span><div className="mt-1 h-1 overflow-hidden rounded-full bg-[var(--elevated)]"><div className="h-full rounded-full" style={{ width: productOverallScore(product) + "%", background: product.color }} /></div></td>)}</tr>
          <tr className="border-b border-line"><th className="sticky start-0 bg-[var(--surface)] p-3 text-start text-[10px] font-medium text-muted">{t("compare.compat")}</th>{products.map((product) => { const result = analyzeCompatibility({ ...baseParts, [category]: product }); const tone = result.status === "compatible" ? "badge-success" : result.status === "warnings" ? "badge-warning" : result.status === "incompatible" ? "badge-danger" : "badge-muted"; return <td key={product.id} className="border-s border-line p-3"><span className={"badge !text-[8px] " + tone}>{t("compat.status." + result.status)}</span><p className="mt-1 text-[8.5px] leading-relaxed text-subtle">{t("shared.issueSummary", { errors: nf(result.issues.filter((issue) => issue.severity === "error").length), warnings: nf(result.issues.filter((issue) => issue.severity === "warning").length) })}</p></td>; })}</tr>
          {labels.map((label) => <tr key={label} className="border-b border-line last:border-0"><th className="sticky start-0 bg-[var(--surface)] p-3 text-start text-[10px] font-medium text-muted">{label}</th>{products.map((product) => <td key={product.id} className="border-s border-line p-3 text-[10.5px] font-medium">{specValue(product, label)}</td>)}</tr>)}
        </tbody>
      </table>
      <p className="border-t border-line px-3 py-2 text-[8.5px] leading-relaxed text-subtle">{t("compare.indexNote")}</p>
    </div>
  );
}
