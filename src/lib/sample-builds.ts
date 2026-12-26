import type { Build, BuildComponentSelection } from "@/lib/types";

function sel(productId: string, condition: "new" | "used" = "new"): BuildComponentSelection {
  return { productId, condition };
}

function preset(id: string, name: string, mode: Build["mode"], budget: number | null, useCase: Build["useCase"], components: Record<string, BuildComponentSelection>): Build {
  const now = "2026-01-01T00:00:00.000Z";
  return { id: "preset-" + id, name, mode, components, createdAt: now, updatedAt: now, public: true, budget, useCase };
}

export interface PresetBuild extends Build {
  tagline: string;
  audience: string;
  accent: string;
}

export const PRESET_BUILDS: PresetBuild[] = [
  {
    ...preset("sniper-1080p", "Sniper 1080p", "new", 9000, "gaming-1080p", {
      cpu: sel("cpu-i5-12400f"), motherboard: sel("mb-b760m-d4"), ram: sel("ram-16-ddr4"), gpu: sel("gpu-rtx-4060"),
      storage: sel("ssd-p3plus-1tb"), cooler: sel("cool-pa120"), psu: sel("psu-mag650"), case: sel("case-4000d"), fans: sel("fans-p12-3"),
    }),
    tagline: "Full HD, 144 Hz, sans compromis inutiles.", audience: "Gaming 1080p · streaming léger", accent: "#22D3EE",
  },
  {
    ...preset("creator-1440p", "Créateur 1440p", "hybrid", 20000, "video-editing", {
      cpu: sel("cpu-r7-7800x3d"), motherboard: sel("mb-b650m"), ram: sel("ram-32-ddr5"), gpu: sel("gpu-rtx-4070-super", "used"),
      storage: sel("ssd-sn850x-2tb"), cooler: sel("cool-aio240"), psu: sel("psu-rme750"), case: sel("case-lancool216"), fans: sel("fans-uni-3"),
    }),
    tagline: "Montage 4K, jeu 1440p et marge d'évolution.", audience: "Création · gaming 1440p", accent: "#A78BFA",
  },
  {
    ...preset("studio-4k", "Studio 4K", "new", 42000, "gaming-4k", {
      cpu: sel("cpu-i7-14700k"), motherboard: sel("mb-b760-atx-d5"), ram: sel("ram-64-ddr5"), gpu: sel("gpu-rtx-4080-super"),
      storage: sel("ssd-sn850x-2tb"), cooler: sel("cool-aio360"), psu: sel("psu-focus850"), case: sel("case-north"), fans: sel("fans-p12-3"),
    }),
    tagline: "4K confortable, rendu et IA locale.", audience: "4K · création · IA", accent: "#F59E0B",
  },
  {
    ...preset("office-essential", "Bureau Essentiel", "new", 5500, "office", {
      cpu: sel("cpu-r5-5600"), motherboard: sel("mb-b550m"), ram: sel("ram-16-ddr4"), gpu: sel("gpu-rx-6600"),
      storage: sel("ssd-p3plus-1tb"), cooler: sel("cool-ak400"), psu: sel("psu-cv550"), case: sel("case-air100"),
    }),
    tagline: "Bureautique fluide et jeu occasionnel.", audience: "Bureau · études · e-sport", accent: "#22C55E",
  },
];

export const PRESET_BY_ID = new Map(PRESET_BUILDS.map((build) => [build.id, build]));


export function presetName(build: Build,locale:"en"|"fr"|"ar") {
  const names: Record<string, Record<"en"|"fr"|"ar",string>> = {
    "preset-sniper-1080p": {en:"1080p gaming",fr:"Jeu en 1080p",ar:"ألعاب 1080p"},
    "preset-creator-1440p": {en:"Video editing",fr:"Montage vidéo",ar:"تحرير الفيديو"},
    "preset-studio-4k": {en:"4K gaming",fr:"Jeu en 4K",ar:"ألعاب 4K"},
    "preset-office-essential": {en:"Office & study",fr:"Bureautique et études",ar:"المكتب والدراسة"}
  };
  return names[build.id]?.[locale] ?? build.name;
}
