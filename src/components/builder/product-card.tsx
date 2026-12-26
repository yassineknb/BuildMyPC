"use client";
import {MarketCard} from "../market-card";

import { useEffect, useState } from "react";
import { AlertTriangle, Check, ExternalLink, Info, Plus, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useI18n, formatMad } from "@/lib/i18n";
import { effectivePrice } from "@/lib/pricing";
import { availableConditions, resolveAvailableCondition } from "@/lib/conditions";
import { keySpecs } from "@/lib/specs";
import type { CategoryId, PriceOverride, Product } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  product: Product;
  category: CategoryId;
  condition: "new" | "used";
  selected: boolean;
  overrides: Record<string, PriceOverride>;
  compatStatus: "compatible" | "warnings" | "incompatible" | "insufficient";
  onAdd: (productId: string, condition: "new" | "used") => void;
  onCondition: (condition: "new" | "used") => void;
  onRemove: () => void;
}

export function ProductCard({ product, category, condition: initialCondition, selected, overrides, compatStatus, onAdd, onCondition, onRemove }: Props) {
  const { t, locale } = useI18n();
  const [condition, setCondition] = useState<"new" | "used">(initialCondition);
  const available = availableConditions(product, overrides);
  const hasNew = available.includes("new");
  const hasUsed = available.includes("used");
  const current = selected ? initialCondition : resolveAvailableCondition(product, condition, overrides) ?? condition;
  const price = effectivePrice(product, current, overrides);
  const specs = keySpecs(product,locale).slice(0, 3);
  const compat = compatStatus === "compatible" ? { tone: "success", label: t("builder.compatible"), Icon: ShieldCheck } : compatStatus === "warnings" ? { tone: "warning", label: t("builder.warning"), Icon: AlertTriangle } : compatStatus === "incompatible" ? { tone: "danger", label: t("builder.incompatible"), Icon: AlertTriangle } : { tone: "muted", label: t("compat.status.insufficient"), Icon: Info };
  const CompatIcon = compat.Icon;
  const badgeTone = compat.tone === "success" ? "badge-success" : compat.tone === "warning" ? "badge-warning" : compat.tone === "danger" ? "badge-danger" : "badge-muted";

  useEffect(() => {
    setCondition(initialCondition);
  }, [initialCondition]);

  const choose = (next: "new" | "used") => {
    setCondition(next);
    if (selected) onCondition(next);
  };

  return (
    <article className={cn("card relative flex flex-col !p-0 transition-all", selected ? "border-[var(--primary)]/60 bg-[color-mix(in_srgb,var(--primary)_5%,var(--surface))] shadow-[0_0_0_1px_color-mix(in_srgb,var(--primary)_25%,transparent)]" : "hover:border-[var(--border-strong)]")}>
      <div className="flex items-start justify-between gap-2 p-3.5 pb-0">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: product.color }} aria-hidden="true" />
          <span className="truncate text-[12px] font-medium uppercase tracking-wider text-subtle">{product.brand} · {product.generation}</span>
        </div>
        {selected ? <span className="badge badge-success shrink-0"><Check className="h-2.5 w-2.5" />{t("builder.selected")}</span> : (
          <span className={cn("badge shrink-0", badgeTone)}><CompatIcon className="h-2.5 w-2.5" aria-hidden="true" />{compat.label}</span>
        )}
      </div>
      <MarketCard product={product} condition={current} override={overrides[product.id]?.[current==="new"?"newPrice":"usedPrice"]!==undefined}/>
<div className="flex flex-1 flex-col p-3.5 pt-2">
        <Link href={"/catalog/" + product.slug} className="group/title flex min-h-6 items-start justify-between gap-2 py-0.5">
          <h3 className="text-[13px] font-[620] leading-snug tracking-[-.015em] group-hover/title:text-[var(--primary-text)]">{product.name}</h3>
          <ExternalLink className="mt-0.5 h-3 w-3 shrink-0 text-subtle opacity-0 transition-opacity group-hover/title:opacity-100" aria-hidden="true" />
        </Link>
        <dl className="mt-2.5 grid grid-cols-3 gap-1.5">
          {specs.map((spec) => (
            <div key={spec.label} className="rounded-md border border-line bg-[var(--elevated)]/45 px-1.5 py-1">
              <dt className="text-subtle">{spec.label}</dt>
              <dd className="font-medium">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto pt-3">
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-1.5"><p className="text-[15px] font-[650] tracking-[-.03em]">{price !== null ? formatMad(price, locale) : t("common.priceUnavailable")}</p>{current === "used" && <span className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--warning)]">{t("builder.condition.used")}</span>}</div>
              <div className="mt-1 flex gap-1">
                {hasNew && <button type="button" onClick={() => choose("new")} aria-pressed={current === "new"} className={cn("inline-flex min-h-6 items-center rounded px-2 text-[11.5px] font-semibold", current === "new" ? "bg-[var(--primary-soft)] text-[var(--primary-text)]" : "text-subtle hover:text-foreground")}>{t("builder.condition.new")}</button>}
                {hasUsed && <button type="button" onClick={() => choose("used")} aria-pressed={current === "used"} className={cn("inline-flex min-h-6 items-center rounded px-2 text-[11.5px] font-semibold", current === "used" ? "bg-[var(--warning-soft)] text-[var(--warning)]" : "text-subtle hover:text-foreground")}>{t("builder.condition.used")}</button>}
              </div>
            </div>
            {selected ? (
              <button type="button" onClick={onRemove} className="btn btn-ghost btn-sm !h-10 !min-h-0 !px-2 !text-[13px]" aria-label={t("common.remove") + " " + product.name}><X className="h-3 w-3" />{t("common.remove")}</button>
            ) : (
              <button type="button" aria-label={t("builder.addToBuild")+" "+product.name} onClick={() => onAdd(product.id, current)} disabled={!hasNew && !hasUsed} className="btn btn-primary btn-sm !h-10 !min-h-0 !px-2.5 !text-[13px]"><Plus className="h-3 w-3" />{t("builder.addToBuild")}</button>
            )}
          </div>
          <p className="mt-1.5 truncate text-[11.5px] text-subtle">{product.category === "cpu" ? product.specs.cpu?.socket : product.category === "motherboard" ? product.specs.motherboard?.formFactor : product.warrantyMonths ? t("builder.warranty", { years: Math.round(product.warrantyMonths / 12) }) : t("common.demoEstimate")}</p>
        </div>
      </div>
    </article>
  );
}