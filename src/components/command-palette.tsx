"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { PRODUCTS } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { formatMad } from "@/lib/i18n";
import { useDialogFocus } from "@/lib/use-dialog-focus";
import { CategoryIcon } from "./category-icon";

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const dialogRef = useDialogFocus(open, onClose);

  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  const pages=["showroom","builder","smart-build","catalog","saved","compare","guides","settings","estimator","upgrade","prices","used","dashboard"]
    .map(path=>({path,label:t("nav."+(path==="smart-build"?"smart":path))}))
    .filter(p=>(p.label+" "+p.path).toLowerCase().includes(query.trim().toLowerCase())).slice(0,4);
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter((product) => {
      const specs = Object.values(product.specs).flatMap((spec) => (spec ? Object.values(spec).map(String) : []));
      return [product.name, t("category."+product.category),product.category, product.brand, product.generation, ...specs].join(" ").toLowerCase().includes(term);
    }).slice(0, 8);
  }, [query,t]);

  if (!open) return null;

  const go = (slug: string) => {
    onClose();
    router.push("/catalog/" + slug);
  };

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div ref={dialogRef} tabIndex={-1} className="dialog-panel !p-2" role="dialog" aria-modal="true" aria-label={t("common.search")}>
        <div className="flex items-center gap-3 border-b border-line px-3 pb-3 pt-2">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            data-autofocus
            onKeyDown={e=>{if(e.key==="Enter"&&!e.nativeEvent.isComposing){if(pages.length){onClose();router.push("/"+pages[0].path)}else if(results.length)go(results[0].slug)}}}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("search.placeholder")}
            className="min-w-0 flex-1 bg-transparent py-2 text-[14px] outline-none placeholder:text-subtle"
            aria-label={t("common.search")}
          />
          <button type="button" onClick={onClose} className="btn btn-ghost btn-icon" aria-label={t("common.close")}>
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[58vh] overflow-y-auto p-2">
          {pages.map(page=><button key={page.path} className="search-route" onClick={()=>{onClose();router.push("/"+page.path)}}>{page.label}<ArrowRight size={15}/></button>)}
          {results.length === 0 && !pages.length ? (
            <p className="px-3 py-8 text-center text-[13px] text-muted">{t("common.empty")}</p>
          ) : (
            <ul className="space-y-1">
              {results.map((product) => (
                <li key={product.id}>
                  <button type="button" onClick={() => go(product.slug)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors hover:bg-[var(--primary-soft)]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: product.color + "1f", color: product.color }}>
                      <CategoryIcon category={product.category} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold">{product.name}</span>
                      <span className="block truncate text-[11px] text-muted">{t("category." + product.category)} · {product.brand}</span>
                    </span>
                    <span className="hidden shrink-0 text-[11.5px] font-medium text-muted sm:block">
                      {product.price.newPrice ? formatMad(product.price.newPrice, locale) : t("common.priceUnavailable")}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-subtle rtl:rotate-180" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex items-center justify-between border-t border-line px-3 py-2.5 text-[10.5px] text-subtle">
          <span>{t("search.hint")}</span>
          <span className="hidden sm:block"><kbd className="rounded border border-line px-1.5 py-0.5">Ctrl</kbd> + <kbd className="rounded border border-line px-1.5 py-0.5">K</kbd></span>
        </div>
      </div>
    </div>
  );
}