import type { Entry, Locale } from "./types";
import { navMessages } from "./nav";
import { commonMessages } from "./common";
import { taxonomyMessages } from "./taxonomy";
import { useCaseMessages } from "./use-cases";
import { compatibilityMessages } from "./compatibility";
import { whyPerformanceMessages } from "./why-performance";
import { whyValueMessages } from "./why-value";
import { whyReliabilityMessages } from "./why-reliability";
import { homeMessages } from "./home";
import { homeSectionsMessages } from "./home-sections";
import { homePricesMessages } from "./home-prices";
import { builderMessages } from "./builder";
import { catalogMessages } from "./catalog";
import { smartMessages } from "./smart";
import { productMessages } from "./product";
import { compareMessages } from "./compare";
import { savedMessages } from "./saved";
import { usedMessages } from "./used";
import { estimatorMessages } from "./estimator";
import { upgradeMessages } from "./upgrade";
import { pricesMessages } from "./prices";
import { dashboardMessages } from "./dashboard";
import { settingsMessages } from "./settings";
import { guidesMessages } from "./guides";
import { adminMessages } from "./admin";

export const messages: Record<string, Entry> = {
  ...navMessages, ...commonMessages, ...taxonomyMessages, ...useCaseMessages,
  ...compatibilityMessages, ...whyPerformanceMessages, ...whyValueMessages, ...whyReliabilityMessages,
  ...homeMessages, ...homeSectionsMessages, ...homePricesMessages, ...builderMessages, ...catalogMessages, ...smartMessages, ...productMessages, ...compareMessages, ...savedMessages, ...usedMessages, ...estimatorMessages, ...upgradeMessages, ...pricesMessages, ...dashboardMessages, ...settingsMessages, ...guidesMessages, ...adminMessages,
};

export function translate(locale: Locale, key: string, params?: Record<string, string | number>): string {
  const entry = messages[key];
  let value = entry ? entry[locale] : key;
  if (params) {
    for (const [name, replacement] of Object.entries(params)) value = value.replaceAll("{" + name + "}", String(replacement));
  }
  return value;
}
export type { Entry, Locale };
