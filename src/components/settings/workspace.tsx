"use client";

import { useEffect, useState } from "react";
import { Check, Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { DemoBadge } from "@/components/ui";
import { AppearanceCard } from "./appearance-card";
import { DefaultsCard } from "./defaults-card";
import { DataCard } from "./data-card";

export function SettingsWorkspace() {
  const { t } = useI18n();
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(null), 3200); return () => window.clearTimeout(timer); }, [toast]);

  return (
    <div className="container-page py-8">
      <div className="mb-6 max-w-[78ch]"><p className="eyebrow mb-2 flex items-center gap-2"><Globe className="h-3 w-3 text-[var(--secondary)]" />{t("settings.eyebrow")}</p><h1 className="text-[clamp(28px,4.4vw,48px)] font-[650] tracking-[-.05em]">{t("settings.title")}</h1><p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t("settings.subtitle")}</p><div className="mt-3"><DemoBadge compact /></div></div>
      <div className="grid gap-4 lg:grid-cols-2"><AppearanceCard /><DefaultsCard onSaved={() => setToast(t("settings.saved"))} /><DataCard onToast={(message) => setToast(message)} /></div>
      {toast && <div role="status" className="fixed bottom-24 end-4 z-[90] flex max-w-sm items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-[11.5px] shadow-2xl xl:bottom-6"><Check className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" />{toast}</div>}
    </div>
  );
}
