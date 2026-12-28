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

export type Language=Locale|"ary";
const darija:Record<string,string>={
 "nav.home":"الرئيسية","nav.smart":"على قدّ الميزانية","nav.builder":"جمّع حاسوبك","nav.showroom":"شوف الحاسوب","nav.catalog":"القطع","nav.prices":"الأثمنة","nav.saved":"اللي حفظتي","nav.upgrade":"طوّر حاسوبك","nav.language":"اللغة","nav.compare":"قارن","nav.used":"المستعمل","nav.settings":"الإعدادات","nav.dashboard":"الحساب ديالك",
 "smart.title":"لقا حاسوب على قدّ ميزانيتك","smart.subtitle":"دخل شحال باغي تصرف بالدرهم وفاش غادي تستعمل الحاسوب.","smart.budget":"شحال الميزانية ديالك؟","smart.generate":"ورّيني الاختيارات","smart.results":"هادشي اللي لقينا ليك","smart.load":"شوف هاد التجميعة","smart.insufficient":"ما لقيناش تجميعة كاملة بهاد الميزانية","common.mad":"درهم","catalog.search":"قلّب بالسمية ولا بالموديل","builder.condition.new":"جديد","builder.condition.used":"مستعمل","useCase.office":"القراية والخدمة","useCase.programming":"البرمجة","useCase.gaming-1080p":"الألعاب بدقة 1080p"
};
interface LocaleContextValue {
  language:Language;
  d:boolean;
  locale: Locale;
  setLocale: (locale: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  dir: "ltr" | "rtl";
  nf: (value: number) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [language, setLocaleState] = useState<Language>("en");
  const locale=language==="ary"?"ar":language;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLocale(saved)||saved==="ary") setLocaleState(saved);
    } catch {
      /* storage can be unavailable in private contexts */
    }
  }, []);

  useEffect(() => {
    const dir = RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    document.documentElement.dataset.locale = locale;
  }, [locale,language]);

  const setLocale = useCallback((next: Language) => {
    if (next!=="ary"&&!LOCALES.includes(next)) return;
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
    return { locale,language,d:language==="ary",setLocale, t: (key, params) => language==="ary"&&Object.hasOwn(darija,key)?darija[key]:translate(locale, key, params), dir, nf };
  }, [locale,language, setLocale,refresh]);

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
