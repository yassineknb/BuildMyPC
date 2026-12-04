import type { Product } from "@/lib/types";
import { monitor } from "./products";

export const MONITORS: Product[] = [
  monitor({
    id: "mon-aoc-24", slug: "aoc-24g2sp-24-1080p-165hz", name: "AOC 24G2SP 24\" 1080p 165Hz", brand: "AOC", generation: "24-inch IPS", releaseYear: 2022,
    tagline: "A fast, affordable 1080p gaming display.", description: "A 24-inch IPS panel with 165 Hz refresh and good motion clarity for esports. Perfect for 1080p builds; not a meaningful upgrade for 1440p-class GPUs.",
    highlights: ["1080p IPS", "165 Hz", "Adaptive Sync"],
    specs: { monitor: { sizeInch: 24, resolution: "1920×1080", refreshHz: 165, panel: "IPS", responseMs: 1 } },
    detailSpecs: [{ label: "Size", value: "23.8-inch" }, { label: "Resolution", value: "1920×1080" }, { label: "Refresh rate", value: "165 Hz" }, { label: "Panel", value: "IPS" }, { label: "Response", value: "1 ms MPRT" }, { label: "Adaptive sync", value: "FreeSync Premium" }],
    price: [1650, 1100], performance: { gaming: 40, productivity: 34, multitasking: 30, ai: 15, video: 33, render: 24, upgrade: 30 },
    power: { tdp: 22, loadEstimate: 25 }, warrantyMonths: 24, useCases: ["budget-gaming", "gaming-1080p", "competitive-gaming", "office"],
  }),
  monitor({
    id: "mon-m27q", slug: "gigabyte-m27q-27-1440p-170hz", name: "Gigabyte M27Q 27\" 1440p 170Hz", brand: "Gigabyte", generation: "27-inch IPS", releaseYear: 2021,
    tagline: "Sharp 1440p with high refresh and KVM.", description: "A 27-inch 1440p IPS display with 170 Hz and a built-in KVM. A strong match for RTX 4070 or RX 7800 XT builds and mixed productivity use.",
    highlights: ["1440p IPS", "170 Hz", "USB-C KVM"],
    specs: { monitor: { sizeInch: 27, resolution: "2560×1440", refreshHz: 170, panel: "IPS", responseMs: 0.5 } },
    detailSpecs: [{ label: "Size", value: "27-inch" }, { label: "Resolution", value: "2560×1440" }, { label: "Refresh rate", value: "170 Hz" }, { label: "Panel", value: "IPS" }, { label: "Response", value: "0.5 ms MPRT" }, { label: "Extras", value: "KVM + USB-C" }],
    price: [2950, 2150], performance: { gaming: 58, productivity: 55, multitasking: 48, ai: 22, video: 52, render: 38, upgrade: 42 },
    power: { tdp: 30, loadEstimate: 34 }, warrantyMonths: 36, useCases: ["gaming-1440p", "programming", "video-editing", "workstation", "gaming-1080p"],
  }),
  monitor({
    id: "mon-g7-4k", slug: "samsung-odyssey-g7-28-4k-144hz", name: "Samsung Odyssey G7 28\" 4K 144Hz", brand: "Samsung", generation: "28-inch IPS", releaseYear: 2022,
    tagline: "A 4K 144 Hz window into high-end builds.", description: "A 28-inch 4K IPS panel with 144 Hz and HDR support. It requires a strong GPU to drive native 4K in modern titles; criterion for premium builds.",
    highlights: ["4K IPS", "144 Hz", "DisplayHDR 400"],
    specs: { monitor: { sizeInch: 28, resolution: "3840×2160", refreshHz: 144, panel: "IPS", responseMs: 1 } },
    detailSpecs: [{ label: "Size", value: "28-inch" }, { label: "Resolution", value: "3840×2160" }, { label: "Refresh rate", value: "144 Hz" }, { label: "Panel", value: "IPS" }, { label: "HDR", value: "DisplayHDR 400" }, { label: "Adaptive sync", value: "FreeSync Premium Pro" }],
    price: [5450, 4200], performance: { gaming: 72, productivity: 72, multitasking: 62, ai: 28, video: 69, render: 52, upgrade: 55 },
    power: { tdp: 45, loadEstimate: 50 }, warrantyMonths: 24, useCases: ["gaming-4k", "video-editing", "3d-modeling", "workstation", "cad-engineering"],
  }),
];
