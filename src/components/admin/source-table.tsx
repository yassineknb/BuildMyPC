"use client";

import { DATA_SOURCES } from "@/lib/data/products";
import { useI18n } from "@/lib/i18n";

const TONE: Record<string, string> = { demo: "badge-muted", "not-connected": "badge-warning", "manual-only": "badge-muted", "needs-review": "badge-warning" };

export function SourceTable() {
  const { t } = useI18n();
  return (
    <section className="card overflow-hidden !p-0">
      <div className="border-b border-line px-4 py-3"><h2 className="section-title !text-[16px]">{t("admin.sources")}</h2><p className="mt-1 max-w-[80ch] text-[9.5px] leading-relaxed text-muted">{t("admin.sourcesBody")}</p></div>
      <div className="overflow-x-auto"><table className="data-table"><thead><tr><th>{t("admin.override.select")}</th><th>{t("admin.source.type")}</th><th>{t("admin.source.method")}</th><th>{t("admin.source.cadence")}</th><th>{t("admin.source.status")}</th></tr></thead><tbody>{DATA_SOURCES.map((source) => <tr key={source.id}><td className="min-w-[180px]"><p className="text-[10px] font-medium">{source.name}</p><p className="mt-0.5 text-[8px] leading-relaxed text-subtle">{source.note}</p></td><td className="whitespace-nowrap text-[9px]">{t("source.type." + source.type)}</td><td className="min-w-[180px] text-[9px] leading-relaxed text-muted">{source.method}</td><td className="whitespace-nowrap text-[9px] text-muted">{source.cadence}</td><td><span className={"badge !text-[7.5px] " + (TONE[source.status] ?? "badge-muted")}>{t("source.status." + source.status)}</span></td></tr>)}</tbody></table></div>
    </section>
  );
}