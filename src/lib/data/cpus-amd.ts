import type { Product } from "@/lib/types";
import { cpu } from "./products";

export const AMD_CPUS: Product[] = [
  cpu({
    id: "cpu-r5-5600", slug: "amd-ryzen-5-5600", name: "AMD Ryzen 5 5600", brand: "AMD", generation: "Zen 3", releaseYear: 2022,
    tagline: "The smart budget platform that aged beautifully.", description: "Six fast Zen 3 cores on an affordable AM4 platform. Used AM4 boards make it one of the best value routes into modern 1080p gaming.",
    highlights: ["6 cores / 12 threads", "Affordable AM4 ecosystem", "Included Wraith Stealth"],
    specs: { cpu: { socket: "AM4", cores: 6, threads: 12, baseClockGhz: 3.5, boostClockGhz: 4.4, tdp: 65, integratedGraphics: false, unlocked: true, memorySupport: ["DDR4"] } },
    detailSpecs: [{ label: "Socket", value: "AM4" }, { label: "Cores / threads", value: "6 / 12" }, { label: "Boost clock", value: "4.4 GHz" }, { label: "L3 cache", value: "32 MB" }, { label: "TDP", value: "65 W" }, { label: "Included cooler", value: "Wraith Stealth" }],
    price: [1150, 780], performance: { gaming: 54, productivity: 53, multitasking: 45, ai: 25, video: 52, render: 44, upgrade: 46 },
    power: { tdp: 65, loadEstimate: 88 }, warrantyMonths: 24, useCases: ["budget-gaming", "office", "programming", "gaming-1080p"],
  }),
  cpu({
    id: "cpu-r5-7600", slug: "amd-ryzen-5-7600", name: "AMD Ryzen 5 7600", brand: "AMD", generation: "Zen 4", releaseYear: 2023,
    tagline: "A modern AM5 foundation with years of headroom.", description: "Six Zen 4 cores, an efficient 5 nm design and an upgradeable AM5 socket. DDR5 and platform costs are higher, but long-term upgrade options are excellent.",
    highlights: ["6 cores / 12 threads", "AM5 upgrade path", "Integrated RDNA 2 graphics"],
    specs: { cpu: { socket: "AM5", cores: 6, threads: 12, baseClockGhz: 3.8, boostClockGhz: 5.1, tdp: 65, integratedGraphics: true, unlocked: true, memorySupport: ["DDR5"] } },
    detailSpecs: [{ label: "Socket", value: "AM5" }, { label: "Cores / threads", value: "6 / 12" }, { label: "Boost clock", value: "5.1 GHz" }, { label: "L3 cache", value: "32 MB" }, { label: "TDP", value: "65 W" }, { label: "Included cooler", value: "Wraith Stealth" }],
    price: [2100, 1550], performance: { gaming: 66, productivity: 64, multitasking: 55, ai: 32, video: 62, render: 52, upgrade: 78 },
    power: { tdp: 65, loadEstimate: 98 }, warrantyMonths: 36, useCases: ["gaming-1080p", "gaming-1440p", "programming", "video-editing", "budget-gaming"],
  }),
  cpu({
    id: "cpu-r7-5700x3d", slug: "amd-ryzen-7-5700x3d", name: "AMD Ryzen 7 5700X3D", brand: "AMD", generation: "Zen 3 3D V-Cache", releaseYear: 2024,
    tagline: "A used-market gaming specialist.", description: "Large 3D V-Cache makes this AM4 chip punch far above its price in strategy, simulation and open-world games. It is not the best choice for heavily threaded rendering.",
    highlights: ["96 MB L3 cache", "Outstanding simulation gaming", "AM4 drop-in upgrade"],
    specs: { cpu: { socket: "AM4", cores: 8, threads: 16, baseClockGhz: 3.0, boostClockGhz: 4.1, tdp: 105, integratedGraphics: false, unlocked: false, memorySupport: ["DDR4"] } },
    detailSpecs: [{ label: "Socket", value: "AM4" }, { label: "Cores / threads", value: "8 / 16" }, { label: "Boost clock", value: "4.1 GHz" }, { label: "L3 cache", value: "96 MB" }, { label: "TDP", value: "105 W" }, { label: "Included cooler", value: "No" }],
    price: [2150, 1500], performance: { gaming: 70, productivity: 64, multitasking: 59, ai: 27, video: 60, render: 57, upgrade: 44 },
    power: { tdp: 105, loadEstimate: 142 }, warrantyMonths: 24, useCases: ["gaming-1080p", "gaming-1440p", "competitive-gaming", "programming"],
  }),
  cpu({
    id: "cpu-r7-7800x3d", slug: "amd-ryzen-7-7800x3d", name: "AMD Ryzen 7 7800X3D", brand: "AMD", generation: "Zen 4 3D V-Cache", releaseYear: 2023,
    tagline: "The gaming-first AM5 benchmark.", description: "The 7800X3D concentrates its advantage in gaming: high frame rates, exceptional 1% lows and reasonable power. Productivity is competent but not its primary purpose.",
    highlights: ["96 MB 3D V-Cache", "Best-in-class gaming efficiency", "AM5 long-term platform"],
    specs: { cpu: { socket: "AM5", cores: 8, threads: 16, baseClockGhz: 4.2, boostClockGhz: 5.0, tdp: 120, integratedGraphics: true, unlocked: false, memorySupport: ["DDR5"] } },
    detailSpecs: [{ label: "Socket", value: "AM5" }, { label: "Cores / threads", value: "8 / 16" }, { label: "Boost clock", value: "5.0 GHz" }, { label: "L3 cache", value: "96 MB" }, { label: "TDP", value: "120 W" }, { label: "Included cooler", value: "No" }],
    price: [4350, 3450], performance: { gaming: 92, productivity: 78, multitasking: 71, ai: 38, video: 76, render: 68, upgrade: 82 },
    power: { tdp: 120, loadEstimate: 162 }, warrantyMonths: 36, useCases: ["gaming-1440p", "gaming-4k", "competitive-gaming", "gaming-1080p"],
  }),
  cpu({
    id: "cpu-r9-7950x", slug: "amd-ryzen-9-7950x", name: "AMD Ryzen 9 7950X", brand: "AMD", generation: "Zen 4", releaseYear: 2022,
    tagline: "Sixteen cores for serious creation workloads.", description: "A 16-core AM5 processor with excellent rendering and compilation throughput. It is overkill for most games and needs a robust cooling and power budget.",
    highlights: ["16 cores / 32 threads", "Strong multi-core scaling", "Integrated graphics for troubleshooting"],
    specs: { cpu: { socket: "AM5", cores: 16, threads: 32, baseClockGhz: 4.5, boostClockGhz: 5.7, tdp: 230, integratedGraphics: true, unlocked: true, memorySupport: ["DDR5"] } },
    detailSpecs: [{ label: "Socket", value: "AM5" }, { label: "Cores / threads", value: "16 / 32" }, { label: "Boost clock", value: "5.7 GHz" }, { label: "L3 cache", value: "64 MB" }, { label: "TDP", value: "230 W" }, { label: "Included cooler", value: "No" }],
    price: [5950, 4700], performance: { gaming: 79, productivity: 98, multitasking: 98, ai: 58, video: 96, render: 96, upgrade: 84 },
    power: { tdp: 230, loadEstimate: 275 }, warrantyMonths: 36, useCases: ["workstation", "3d-modeling", "cad-engineering", "video-editing", "data-science", "cloud-virtualization", "local-llm"],
  }),
];
