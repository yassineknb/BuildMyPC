"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useBuildStore } from "@/lib/store";

export function DefaultsCard({ onSaved }: { onSaved: () => void }) {
  const { t } = useI18n();
  const preferences = useBuildStore((state) => state.preferences);
  const setPreferences = useBuildStore((state) => state.setPreferences);
  return (
    <section className="card !p-5">
      <h2 className="section-title !text-[16px]">{t("settings.defaults")}</h2>
      <div className="mt-3 grid gap-3"><label><span className="label">{t("settings.mode")}</span><select value={preferences.defaultMode} onChange={(event) => { setPreferences({ defaultMode: event.target.value as typeof preferences.defaultMode }); onSaved(); }} className="select !text-[11px]">{(['new', 'used', 'hybrid'] as const).map((mode) => <option key={mode} value={mode}>{t("mode." + mode)}</option>)}</select><span className="mt-1 block text-[8.5px] leading-relaxed text-subtle">{t("settings.modeBody")}</span></label></div>
      <p className="mt-3 rounded-lg border border-line bg-[var(--elevated)]/40 px-3 py-2.5 text-[8.5px] leading-relaxed text-subtle">{t("settings.badgesHonesty")}</p>
      <label className="mt-2 flex items-start gap-2.5 rounded-lg border border-line bg-[var(--elevated)]/40 px-3 py-2.5"><input type="checkbox" checked={preferences.reduceMotion} onChange={(event) => { setPreferences({ reduceMotion: event.target.checked }); onSaved(); }} className="mt-0.5 accent-[var(--primary)]" /><span><span className="block text-[10.5px] font-medium">{t("settings.motion")}</span><span className="mt-0.5 block text-[8.5px] leading-relaxed text-subtle">{t("settings.motionBody")}</span></span></label>
      {process.env.NODE_ENV !== "production" && <Link href="/admin" className="btn btn-ghost btn-sm mt-3 !h-8 !min-h-0 !text-[9.5px]">{t("settings.admin")}<ArrowRight className="h-3 w-3 rtl:rotate-180" /></Link>}
    </section>
  );
}
