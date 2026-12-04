"use client";

import { Database, Download, ShieldAlert, Trash2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useBuildStore } from "@/lib/store";
import { downloadFile } from "@/lib/build-io";
import { InfoNote } from "@/components/ui";

export function DataCard({ onToast }: { onToast: (message: string) => void }) {
  const { t } = useI18n();
  const savedBuilds = useBuildStore((state) => state.savedBuilds);
  const priceOverrides = useBuildStore((state) => state.priceOverrides);
  const preferences = useBuildStore((state) => state.preferences);
  const clearPriceOverride = useBuildStore((state) => state.clearPriceOverride);

  const exportAll = () => {
    downloadFile(JSON.stringify({ exportedAt: new Date().toISOString(), version: 1, savedBuilds, priceOverrides, preferences }, null, 2), "buildmypc-data.json", "application/json");
    onToast(t("settings.saved"));
  };
  const clearOverrides = () => { for (const productId of Object.keys(priceOverrides)) clearPriceOverride(productId); onToast(t("settings.cleared")); };
  const resetAll = () => { if (!window.confirm(t("settings.resetConfirm"))) return; useBuildStore.persist.clearStorage(); window.location.reload(); };

  return (
    <section className="card !p-5 lg:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="section-title !text-[16px]">{t("settings.data")}</h2><p className="mt-1 max-w-[70ch] text-[10px] leading-relaxed text-muted">{t("settings.dataBody")}</p></div><Database className="h-4 w-4 text-subtle" /></div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3"><div className="rounded-lg border border-line bg-[var(--elevated)]/40 px-3 py-2"><p className="text-[8.5px] text-subtle">{t("dashboard.saved")}</p><p className="mt-0.5 text-[12px] font-medium">{t("settings.count.builds", { count: savedBuilds.length })}</p></div><div className="rounded-lg border border-line bg-[var(--elevated)]/40 px-3 py-2"><p className="text-[8.5px] text-subtle">{t("admin.overrides")}</p><p className="mt-0.5 text-[12px] font-medium">{t("settings.count.overrides", { count: Object.keys(priceOverrides).length })}</p></div><div className="rounded-lg border border-line bg-[var(--elevated)]/40 px-3 py-2"><p className="text-[8.5px] text-subtle">{t("dashboard.local")}</p><p className="mt-0.5 text-[12px] font-medium">{t("settings.demo")}</p></div></div>
      <div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={exportAll} className="btn btn-primary btn-sm"><Download className="h-3.5 w-3.5" />{t("settings.export")}</button><button type="button" onClick={clearOverrides} className="btn btn-secondary btn-sm"><Trash2 className="h-3.5 w-3.5" />{t("settings.clearOverrides")}</button><button type="button" onClick={resetAll} className="btn btn-ghost btn-sm text-[var(--danger)]"><Trash2 className="h-3.5 w-3.5" />{t("settings.resetAll")}</button></div>
      <InfoNote tone="warning" className="mt-3"><ShieldAlert className="me-1.5 inline h-3.5 w-3.5" />{t("settings.demo")}</InfoNote>
    </section>
  );
}
