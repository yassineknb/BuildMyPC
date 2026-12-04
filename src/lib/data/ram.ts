import type { Product } from "@/lib/types";
import { ram } from "./products";

export const RAM: Product[] = [
  ram({
    id: "ram-16-ddr4", slug: "corsair-vengeance-lpx-16gb-ddr4-3200", name: "Corsair Vengeance LPX 16GB DDR4-3200", brand: "Corsair", generation: "DDR4", releaseYear: 2019,
    tagline: "A proven 16 GB dual-channel starter kit.", description: "Two low-profile 8 GB modules at 3200 MT/s. Enough for gaming and general productivity, with clearance for large air coolers.",
    highlights: ["2× 8 GB", "DDR4-3200 CL16", "Low-profile heatspreader"],
    specs: { ram: { type: "DDR4", capacityGb: 16, modules: 2, speedMts: 3200, casLatency: 16, heightMm: 34 } },
    detailSpecs: [{ label: "Capacity", value: "16 GB (2× 8 GB)" }, { label: "Type", value: "DDR4 UDIMM" }, { label: "Speed", value: "3200 MT/s" }, { label: "Latency", value: "CL16" }, { label: "Profile", value: "XMP 2.0" }, { label: "Height", value: "34 mm" }],
    price: [420, 270], performance: { gaming: 42, productivity: 40, multitasking: 34, ai: 22, video: 40, render: 32, upgrade: 30 },
    power: { tdp: 8, loadEstimate: 10 }, warrantyMonths: 60, useCases: ["office", "budget-gaming", "gaming-1080p", "programming"],
  }),
  ram({
    id: "ram-32-ddr4", slug: "gskill-ripjaws-v-32gb-ddr4-3600", name: "G.Skill Ripjaws V 32GB DDR4-3600", brand: "G.Skill", generation: "DDR4", releaseYear: 2020,
    tagline: "32 GB of fast DDR4 for AM4 and LGA1700.", description: "A 2×16 GB kit with 3600 MT/s and CL18 timings. A strong value upgrade for gaming, coding and moderate video timelines on DDR4 platforms.",
    highlights: ["2× 16 GB", "DDR4-3600 CL18", "Dual-rank modules"],
    specs: { ram: { type: "DDR4", capacityGb: 32, modules: 2, speedMts: 3600, casLatency: 18, heightMm: 42 } },
    detailSpecs: [{ label: "Capacity", value: "32 GB (2× 16 GB)" }, { label: "Type", value: "DDR4 UDIMM" }, { label: "Speed", value: "3600 MT/s" }, { label: "Latency", value: "CL18" }, { label: "Profile", value: "XMP 2.0" }, { label: "Height", value: "42 mm" }],
    price: [780, 520], performance: { gaming: 55, productivity: 54, multitasking: 62, ai: 34, video: 61, render: 50, upgrade: 35 },
    power: { tdp: 10, loadEstimate: 12 }, warrantyMonths: 60, useCases: ["gaming-1080p", "gaming-1440p", "programming", "video-editing", "data-science", "cad-engineering"],
  }),
  ram({
    id: "ram-16-ddr5", slug: "kingston-fury-beast-16gb-ddr5-5600", name: "Kingston Fury Beast 16GB DDR5-5600", brand: "Kingston", generation: "DDR5", releaseYear: 2023,
    tagline: "An affordable entry to DDR5.", description: "A single 16 GB DDR5 module at 5600 MT/s. Single-channel operation limits gaming performance; add a matching module later for best results.",
    highlights: ["1× 16 GB", "DDR5-5600 CL36", "Low-profile design"],
    specs: { ram: { type: "DDR5", capacityGb: 16, modules: 1, speedMts: 5600, casLatency: 36, heightMm: 35 } },
    detailSpecs: [{ label: "Capacity", value: "16 GB (1× 16 GB)" }, { label: "Type", value: "DDR5 UDIMM" }, { label: "Speed", value: "5600 MT/s" }, { label: "Latency", value: "CL36" }, { label: "Profile", value: "EXPO / XMP 3.0" }, { label: "Height", value: "35 mm" }],
    price: [620, 450], performance: { gaming: 38, productivity: 43, multitasking: 36, ai: 24, video: 42, render: 34, upgrade: 50 },
    power: { tdp: 9, loadEstimate: 11 }, warrantyMonths: 60, useCases: ["office", "gaming-1080p", "programming", "budget-gaming"],
  }),
  ram({
    id: "ram-32-ddr5", slug: "gskill-flare-x5-32gb-ddr5-6000", name: "G.Skill Flare X5 32GB DDR5-6000 CL30", brand: "G.Skill", generation: "DDR5", releaseYear: 2023,
    tagline: "The AM5 sweet-spot memory kit.", description: "A 2×16 GB EXPO kit tuned for Ryzen 7000 and 9000 systems. 6000 MT/s CL30 is a reliable balance of bandwidth, latency and stability.",
    highlights: ["2× 16 GB", "DDR5-6000 CL30", "AMD EXPO profile"],
    specs: { ram: { type: "DDR5", capacityGb: 32, modules: 2, speedMts: 6000, casLatency: 30, heightMm: 35 } },
    detailSpecs: [{ label: "Capacity", value: "32 GB (2× 16 GB)" }, { label: "Type", value: "DDR5 UDIMM" }, { label: "Speed", value: "6000 MT/s" }, { label: "Latency", value: "CL30" }, { label: "Profile", value: "AMD EXPO" }, { label: "Height", value: "35 mm" }],
    price: [1150, 850], performance: { gaming: 64, productivity: 60, multitasking: 68, ai: 42, video: 67, render: 55, upgrade: 55 },
    power: { tdp: 12, loadEstimate: 14 }, warrantyMonths: 60, useCases: ["gaming-1440p", "gaming-4k", "programming", "video-editing", "machine-learning", "3d-modeling"],
  }),
  ram({
    id: "ram-64-ddr5", slug: "corsair-vengeance-64gb-ddr5-5600", name: "Corsair Vengeance 64GB DDR5-5600", brand: "Corsair", generation: "DDR5", releaseYear: 2023,
    tagline: "Memory headroom for heavy multitasking.", description: "A 2×32 GB kit for large datasets, virtual machines and 4K editing. Verify motherboard QVL support before enabling full EXPO speed with four modules.",
    highlights: ["2× 32 GB", "DDR5-5600 CL40", "Ideal for workstations"],
    specs: { ram: { type: "DDR5", capacityGb: 64, modules: 2, speedMts: 5600, casLatency: 40, heightMm: 35 } },
    detailSpecs: [{ label: "Capacity", value: "64 GB (2× 32 GB)" }, { label: "Type", value: "DDR5 UDIMM" }, { label: "Speed", value: "5600 MT/s" }, { label: "Latency", value: "CL40" }, { label: "Profile", value: "XMP 3.0 / EXPO" }, { label: "Height", value: "35 mm" }],
    price: [2050, 1580], performance: { gaming: 68, productivity: 70, multitasking: 88, ai: 60, video: 82, render: 66, upgrade: 62 },
    power: { tdp: 14, loadEstimate: 16 }, warrantyMonths: 60, useCases: ["workstation", "video-editing", "3d-modeling", "cad-engineering", "cloud-virtualization", "local-llm", "data-science"],
  }),
];
