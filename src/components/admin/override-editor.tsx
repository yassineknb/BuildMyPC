"use client";

import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { PRODUCTS, getProduct } from "@/lib/catalog";
import { useI18n, formatMad } from "@/lib/i18n";
import { useBuildStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function OverrideEditor() {
  const { t, locale } = useI18n();
  const priceOverrides = useBuildStore((state) => state.priceOverrides);
  const setPriceOverride = useBuildStore((state) => state.setPriceOverride);
  const clearPriceOverride = useBuildStore((state) => state.clearPriceOverride);
  const [productId, setProductId] = useState(PRODUCTS[0]?.id ?? "");
  const [value, setValue] = useState("");
  const [condition, setCondition] = useState<"new" | "used">("new");
  const [message, setMessage] = useState<string | null>(null);
  const product = getProduct(productId);
  const reference = product
    ? condition === "new"
      ? product.price.newRange?.[0] ?? product.price.newPrice ?? null
      : product.price.usedRange?.[0] ?? product.price.usedPrice ?? null
    : null;

  const save = () => {
    const price = Number(value);
    if (!product || !Number.isFinite(price) || price < 100 || price > 100_000) { setMessage(t("admin.override.invalid")); return; }
    setPriceOverride({
      productId: product.id,
      ...(condition === "new" ? { newPrice: price } : { usedPrice: price }),
      verifiedAt: new Date().toISOString(),
      status: "pending",
      note: "Local annotation, not a verified market quote",
    });
    setValue("");
    setMessage(t("admin.override.saved"));
  };

  return (
    <section className="card !p-5">
      <h2 className="section-title !text-[16px]">{t("admin.overrides")}</h2><p className="mt-1 max-w-[70ch] text-[10px] leading-relaxed text-muted">{t("admin.overrideBody")}</p>
      <div className="mt-3 grid items-end gap-2 sm:grid-cols-[1fr_120px_140px_auto]"><label><span className="label">{t("admin.override.select")}</span><select value={productId} onChange={(event) => { setProductId(event.target.value); setMessage(null); }} className="select !text-[10.5px]">{PRODUCTS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label><span className="label">{t("admin.override.condition")}</span><select value={condition} onChange={(event) => setCondition(event.target.value === "used" ? "used" : "new")} className="select !text-[10.5px]"><option value="new">{t("common.new")}</option><option value="used">{t("common.used")}</option></select></label><label><span className="label">{t("admin.override.price")}</span><input type="number" min={100} max={100000} step={50} value={value} onChange={(event) => setValue(event.target.value)} className="input !text-[11px] tabular-nums" /></label><button type="button" onClick={save} className="btn btn-primary btn-sm !h-9 !min-h-0 !text-[9.5px]">{t("admin.override.save")}</button></div>
      {product && <p className="mt-2 text-[8.5px] text-subtle">{reference !== null ? t("admin.override.reference", { price: formatMad(reference, locale) }) : t("admin.override.noReference")} · {product.brand}</p>}
      {message && <p className={cn("mt-2 flex items-center gap-1.5 text-[9.5px]", message === t("admin.override.saved") ? "text-[var(--success)]" : "text-[var(--danger)]")}><Check className="h-3 w-3" />{message}</p>}
      <div className="mt-4 border-t border-line pt-3">{Object.keys(priceOverrides).length === 0 ? <p className="text-[10px] leading-relaxed text-subtle">{t("admin.override.none")}</p> : <ul className="space-y-1.5">{Object.values(priceOverrides).map((override) => { const item = getProduct(override.productId); const prices = [override.newPrice !== undefined ? t("common.new") + " " + (override.newPrice === null ? t("common.unavailable") : formatMad(override.newPrice, locale)) : null, override.usedPrice !== undefined ? t("common.used") + " " + (override.usedPrice === null ? t("common.unavailable") : formatMad(override.usedPrice, locale)) : null].filter(Boolean).join(" · "); return <li key={override.productId} className="flex items-center justify-between gap-2 rounded-lg border border-line bg-[var(--elevated)]/40 px-2.5 py-2"><div className="min-w-0"><p className="truncate text-[10px] font-medium">{item?.name ?? override.productId}</p><p className="mt-0.5 text-[8px] text-subtle">{prices} · {t(override.status === "flagged" ? "admin.override.statusFlagged" : "admin.override.statusPending")}</p><p className="mt-0.5 text-[8px] text-subtle">{new Date(override.verifiedAt).toLocaleDateString(locale, { year: "numeric", month: "short", day: "numeric" })}</p></div><button type="button" onClick={() => clearPriceOverride(override.productId)} className="btn btn-ghost btn-sm !h-7 !min-h-0 !text-[8.5px] !px-2"><RotateCcw className="h-3 w-3" />{t("admin.override.remove")}</button></li>; })}</ul>}</div>
    </section>
  );
}