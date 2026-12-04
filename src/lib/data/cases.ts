import type { Product } from "@/lib/types";
import { pcCase } from "./products";

export const CASES: Product[] = [
  pcCase({
    id: "case-air100", slug: "montech-air-100-argb", name: "Montech AIR 100 ARGB", brand: "Montech", generation: "mATX airflow", releaseYear: 2022,
    tagline: "Compact airflow with four fans included.", description: "A mesh-front mATX tower with four pre-installed ARGB fans. It fits most mid-length GPUs and 161 mm coolers, making it a strong budget airflow choice.",
    highlights: ["4 fans included", "Mesh front", "Up to 330 mm GPU"],
    specs: { case: { formFactors: ["mATX", "ITX"], maxGpuLengthMm: 330, maxCoolerHeightMm: 161, includedFans: 4, maxFans: 6, maxRadiatorMm: 240 } },
    detailSpecs: [{ label: "Motherboard support", value: "mATX / ITX" }, { label: "Max GPU length", value: "330 mm" }, { label: "Max cooler height", value: "161 mm" }, { label: "Included fans", value: "4× 120 mm ARGB" }, { label: "Radiator support", value: "Up to 240 mm" }, { label: "Side panel", value: "Tempered glass" }],
    price: [460, 300], performance: { gaming: 26, productivity: 25, multitasking: 22, ai: 18, video: 24, render: 22, upgrade: 25 },
    power: { tdp: 0, loadEstimate: 0 }, warrantyMonths: 24, useCases: ["budget-gaming", "office", "gaming-1080p", "programming"],
  }),
  pcCase({
    id: "case-4000d", slug: "corsair-4000d-airflow", name: "Corsair 4000D Airflow", brand: "Corsair", generation: "ATX airflow", releaseYear: 2020,
    tagline: "A clean, proven ATX airflow chassis.", description: "A spacious mid-tower with a perforated front panel and straightforward cable management. It supports long GPUs and tall air coolers without excess bulk.",
    highlights: ["ATX / mATX", "Up to 360 mm GPU", "2 fans included"],
    specs: { case: { formFactors: ["ATX", "mATX", "ITX"], maxGpuLengthMm: 360, maxCoolerHeightMm: 170, includedFans: 2, maxFans: 6, maxRadiatorMm: 360 } },
    detailSpecs: [{ label: "Motherboard support", value: "ATX / mATX / ITX" }, { label: "Max GPU length", value: "360 mm" }, { label: "Max cooler height", value: "170 mm" }, { label: "Included fans", value: "2× 120 mm" }, { label: "Radiator support", value: "Up to 360 mm" }, { label: "Front I/O", value: "USB-C + USB-A" }],
    price: [850, 580], performance: { gaming: 35, productivity: 34, multitasking: 30, ai: 22, video: 33, render: 30, upgrade: 42 },
    power: { tdp: 0, loadEstimate: 0 }, warrantyMonths: 24, useCases: ["gaming-1080p", "gaming-1440p", "video-editing", "programming", "workstation"],
  }),
  pcCase({
    id: "case-lancool216", slug: "lian-li-lancool-216", name: "Lian Li Lancool 216", brand: "Lian Li", generation: "ATX high-airflow", releaseYear: 2023,
    tagline: "High airflow and room for serious hardware.", description: "A performance-focused mid-tower with two large front fans and excellent thermal characteristics. It accommodates flagship GPUs and 360 mm radiators.",
    highlights: ["2× 160 mm front fans", "Up to 392 mm GPU", "Excellent thermals"],
    specs: { case: { formFactors: ["ATX", "mATX", "ITX"], maxGpuLengthMm: 392, maxCoolerHeightMm: 180, includedFans: 3, maxFans: 7, maxRadiatorMm: 360 } },
    detailSpecs: [{ label: "Motherboard support", value: "ATX / mATX / ITX" }, { label: "Max GPU length", value: "392 mm" }, { label: "Max cooler height", value: "180 mm" }, { label: "Included fans", value: "2× 160 mm + 1× 140 mm" }, { label: "Radiator support", value: "Up to 360 mm" }, { label: "Front I/O", value: "USB-C + 2× USB-A" }],
    price: [1250, 900], performance: { gaming: 46, productivity: 44, multitasking: 38, ai: 28, video: 42, render: 38, upgrade: 56 },
    power: { tdp: 0, loadEstimate: 0 }, warrantyMonths: 24, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "workstation", "3d-modeling", "deep-learning", "local-llm"],
  }),
  pcCase({
    id: "case-north", slug: "fractal-design-north", name: "Fractal Design North", brand: "Fractal Design", generation: "ATX design airflow", releaseYear: 2023,
    tagline: "Warm wood accents without compromising airflow.", description: "A design-forward ATX case with a mesh front, walnut details and good acoustic behaviour. It suits premium living-room and studio builds.",
    highlights: ["ATX support", "Up to 355 mm GPU", "Wood front detail"],
    specs: { case: { formFactors: ["ATX", "mATX", "ITX"], maxGpuLengthMm: 355, maxCoolerHeightMm: 170, includedFans: 2, maxFans: 6, maxRadiatorMm: 360 } },
    detailSpecs: [{ label: "Motherboard support", value: "ATX / mATX / ITX" }, { label: "Max GPU length", value: "355 mm" }, { label: "Max cooler height", value: "170 mm" }, { label: "Included fans", value: "2× 140 mm" }, { label: "Radiator support", value: "Up to 360 mm" }, { label: "Side panel", value: "Tempered glass" }],
    price: [1750, 1300], performance: { gaming: 43, productivity: 43, multitasking: 36, ai: 26, video: 41, render: 37, upgrade: 50 },
    power: { tdp: 0, loadEstimate: 0 }, warrantyMonths: 24, useCases: ["gaming-1440p", "video-editing", "workstation", "programming", "3d-modeling"],
  }),
];
