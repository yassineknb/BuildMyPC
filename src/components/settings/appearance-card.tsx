"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/messages/types";
import { useTheme } from "@/lib/theme";
import type { Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const THEMES: Array<{ value: Theme; icon: React.ReactNode; key: string }> = [
  { value: "dark", icon: <Moon className="h-3.5 w-3.5" />, key: "settings.theme.dark" },
  { value: "light", icon: <Sun className="h-3.5 w-3.5" />, key: "settings.theme.light" },
  { value: "system", icon: <Monitor className="h-3.5 w-3.5" />, key: "settings.theme.system" },
];
const LOCALES: Array<{ value: Locale; key: string }> = [
  { value: "fr", key: "settings.locale.fr" },
  { value: "ar", key: "settings.locale.ar" },
  { value: "en", key: "settings.locale.en" },
];

export function AppearanceCard() {
  const { t, locale, setLocale } = useI18n();
  const { theme, setTheme } = useTheme();
  return (
    <section className="card !p-5">
      <h2 className="section-title !text-[16px]">{t("settings.appearance")}</h2><p className="mt-1 text-[10px] leading-relaxed text-muted">{t("settings.appearanceBody")}</p>
      <div className="mt-3 grid grid-cols-3 gap-1.5">{THEMES.map((item) => <button key={item.value} type="button" onClick={() => setTheme(item.value)} aria-pressed={theme === item.value} className={cn("flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-[10px] font-medium", theme === item.value ? "border-[var(--primary)]/50 bg-[var(--primary-soft)] text-[var(--primary-text)]" : "border-line bg-[var(--elevated)]/40 text-muted hover:border-[var(--border-strong)]")}>{item.icon}{t(item.key)}</button>)}</div>
      <h2 className="section-title mt-5 !text-[16px]">{t("settings.language")}</h2><p className="mt-1 text-[10px] leading-relaxed text-muted">{t("settings.languageBody")}</p>
      <div className="mt-3 grid grid-cols-3 gap-1.5">{LOCALES.map((item) => <button key={item.value} type="button" onClick={() => setLocale(item.value)} aria-pressed={locale === item.value} className={cn("rounded-lg border px-2 py-2 text-[10px] font-medium", locale === item.value ? "border-[var(--primary)]/50 bg-[var(--primary-soft)] text-[var(--primary-text)]" : "border-line bg-[var(--elevated)]/40 text-muted hover:border-[var(--border-strong)]")}>{t(item.key)}</button>)}</div>
    </section>
  );
}
