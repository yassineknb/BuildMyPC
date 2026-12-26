"use client";

import {watchPrices,useLive} from "./live-prices";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { translate } from "./messages";
import type { Locale } from "./messages/types";

const STORAGE_KEY = "buildmypc.locale";
const LOCALES: Locale[] = ["fr", "ar", "en"];
const RTL_LOCALES: Locale[] = ["ar"];

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "fr" || value === "ar" || value === "en";
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  dir: "ltr" | "rtl";
  nf: (value: number) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLocale(saved)) setLocaleState(saved);
    } catch {
      /* storage can be unavailable in private contexts */
    }
  }, []);

  useEffect(() => {
    const dir = RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    if (!LOCALES.includes(next)) return;
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.cookie = "buildmypc-locale=" + next + "; path=/; max-age=31536000; samesite=lax";
    } catch {
      /* ignore */
    }
  }, []);

  const refresh=useLive();useEffect(watchPrices,[]);
  const value = useMemo<LocaleContextValue>(() => {
    const dir = RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
    const numberLocale = locale === "ar" ? "ar-MA-u-nu-latn" : locale === "en" ? "en-MA" : "fr-MA";
    const nf = (input: number) =>
      new Intl.NumberFormat(numberLocale, { maximumFractionDigits: 0 }).format(Math.round(input));
    return { locale, setLocale, t: (key, params) => translate(locale, key, params), dir, nf };
  }, [locale, setLocale,refresh]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useI18n must be used inside LocaleProvider");
  return context;
}

export function formatMad(value: number, locale: Locale, compact = false): string {
  const numberLocale = locale === "ar" ? "ar-MA-u-nu-latn" : locale === "en" ? "en-MA" : "fr-MA";
  const formatted = new Intl.NumberFormat(numberLocale, {
    maximumFractionDigits: 0,
    notation: compact ? "compact" : "standard",
  }).format(value);
  return formatted + " " + translate(locale, "common.mad");
}
