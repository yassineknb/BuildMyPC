import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/catalog";
import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

import {langUrls,moroccoGuides} from "@/lib/morocco-guides";
const BASE = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    { url: BASE + "/builder", changeFrequency: "weekly", priority: 0.9 },
    { url: BASE + "/smart-build", changeFrequency: "weekly", priority: 0.9 },
    { url: BASE + "/partners", changeFrequency: "monthly", priority: 0.6 },
    { url: BASE + "/catalog", changeFrequency: "weekly", priority: 0.9 },
    { url: BASE + "/compare", changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/builds/compare", changeFrequency: "monthly", priority: 0.6 },
    { url: BASE + "/used", changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/estimator", changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/upgrade", changeFrequency: "monthly", priority: 0.7 },
    { url: BASE + "/prices", changeFrequency: "weekly", priority: 0.7 },
    { url: BASE + "/guides", changeFrequency: "weekly", priority: 0.8 },
    { url: BASE + "/methodology", changeFrequency: "yearly", priority: 0.4 },
  ];
  return [
    ...staticRoutes,
    {url:BASE+"/assistant"},{url:BASE+"/showroom"},
    ...Object.values(langUrls).map(url=>({url:BASE+url,alternates:{languages:Object.fromEntries(Object.entries(langUrls).map(([l,u])=>[l,BASE+u]))}})),
    ...moroccoGuides.map(([slug])=>({url:BASE+"/maroc/"+slug})),
    ...PRODUCTS.map((product) => ({ url: BASE + "/catalog/" + product.slug, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...GUIDES.map((guide) => ({ url: BASE + "/guides/" + guide.slug, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
