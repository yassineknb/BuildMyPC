import type { Product } from "@/lib/types";
import { cooler, fan } from "./products";

export const COOLERS: Product[] = [
  cooler({
    id: "cool-hyper212", slug: "cooler-master-hyper-212-black", name: "Cooler Master Hyper 212 Black", brand: "Cooler Master", generation: "Tower air cooler", releaseYear: 2021,
    tagline: "A familiar budget tower for 65 W CPUs.", description: "A single-tower 120 mm air cooler suitable for low-power Intel and AMD CPUs. It will struggle with a 14600KF or 7950X under sustained all-core loads.",
    highlights: ["150 W rating", "159 mm tall", "AM4 / AM5 / LGA1700"],
    specs: { cooler: { type: "air", heightMm: 159, radiatorMm: null, sockets: ["AM4", "AM5", "LGA1700"], tdpRating: 150 } },
    detailSpecs: [{ label: "Type", value: "Single-tower air" }, { label: "Height", value: "159 mm" }, { label: "Fan", value: "1× 120 mm" }, { label: "Heatpipe TDP target", value: "150 W" }, { label: "Sockets", value: "AM4 / AM5 / LGA1700" }, { label: "RGB", value: "No" }],
    price: [480, 300], performance: { gaming: 27, productivity: 30, multitasking: 24, ai: 18, video: 28, render: 25, upgrade: 22 },
    power: { tdp: 4, loadEstimate: 5 }, warrantyMonths: 24, useCases: ["office", "budget-gaming", "gaming-1080p", "programming"],
  }),
  cooler({
    id: "cool-ak400", slug: "deepcool-ak400", name: "DeepCool AK400", brand: "DeepCool", generation: "Tower air cooler", releaseYear: 2022,
    tagline: "A quiet, affordable 220 W-class tower.", description: "A four-heatpipe 120 mm tower with a clean aesthetic. It handles mid-range six-core CPUs quietly and fits compact cases at 155 mm tall.",
    highlights: ["220 W rating", "155 mm tall", "Quiet 120 mm fan"],
    specs: { cooler: { type: "air", heightMm: 155, radiatorMm: null, sockets: ["AM4", "AM5", "LGA1700"], tdpRating: 220 } },
    detailSpecs: [{ label: "Type", value: "Single-tower air" }, { label: "Height", value: "155 mm" }, { label: "Fan", value: "1× 120 mm PWM" }, { label: "Heatpipe TDP target", value: "220 W" }, { label: "Sockets", value: "AM4 / AM5 / LGA1700" }, { label: "RGB", value: "No" }],
    price: [550, 370], performance: { gaming: 35, productivity: 39, multitasking: 31, ai: 24, video: 36, render: 32, upgrade: 32 },
    power: { tdp: 4, loadEstimate: 5 }, warrantyMonths: 24, useCases: ["budget-gaming", "gaming-1080p", "gaming-1440p", "programming", "office"],
  }),
  cooler({
    id: "cool-pa120", slug: "thermalright-peerless-assassin-120-se", name: "Thermalright Peerless Assassin 120 SE", brand: "Thermalright", generation: "Dual-tower air cooler", releaseYear: 2022,
    tagline: "Dual-tower cooling at a mid-range price.", description: "An exceptional value dual-tower cooler with two fans. It can tame a 14600KF or 7800X3D with sensible fan curves and fits cases rated for 155 mm or more.",
    highlights: ["245 W-class cooling", "Dual tower / dual fan", "Excellent price-performance"],
    specs: { cooler: { type: "air", heightMm: 155, radiatorMm: null, sockets: ["AM4", "AM5", "LGA1700"], tdpRating: 245 } },
    detailSpecs: [{ label: "Type", value: "Dual-tower air" }, { label: "Height", value: "155 mm" }, { label: "Fans", value: "2× 120 mm PWM" }, { label: "Heatpipe TDP target", value: "245 W" }, { label: "Sockets", value: "AM4 / AM5 / LGA1700" }, { label: "RGB", value: "No" }],
    price: [750, 540], performance: { gaming: 46, productivity: 50, multitasking: 42, ai: 32, video: 46, render: 41, upgrade: 42 },
    power: { tdp: 6, loadEstimate: 7 }, warrantyMonths: 36, useCases: ["gaming-1080p", "gaming-1440p", "gaming-4k", "programming", "video-editing", "3d-modeling", "workstation"],
  }),
  cooler({
    id: "cool-aio240", slug: "arctic-liquid-freezer-iii-240", name: "Arctic Liquid Freezer III 240", brand: "Arctic", generation: "240 mm AIO", releaseYear: 2024,
    tagline: "A thick 240 mm AIO with strong thermal performance.", description: "A high-performance 240 mm liquid cooler with a thick radiator and VRM fan. It needs a case that supports 240 mm radiators and careful top or front mounting.",
    highlights: ["240 mm radiator", "High static-pressure fans", "AM4 / AM5 / LGA1700"],
    specs: { cooler: { type: "aio", heightMm: 63, radiatorMm: 240, sockets: ["AM4", "AM5", "LGA1700"], tdpRating: 300 } },
    detailSpecs: [{ label: "Type", value: "240 mm AIO" }, { label: "Radiator", value: "240 mm" }, { label: "Fans", value: "2× 120 mm PWM" }, { label: "TDP target", value: "300 W" }, { label: "Sockets", value: "AM4 / AM5 / LGA1700" }, { label: "Pump", value: "Integrated VRM fan" }],
    price: [1250, 880], performance: { gaming: 48, productivity: 52, multitasking: 44, ai: 34, video: 49, render: 44, upgrade: 44 },
    power: { tdp: 10, loadEstimate: 12 }, warrantyMonths: 72, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "3d-modeling", "workstation", "local-llm"],
  }),
  cooler({
    id: "cool-aio360", slug: "lian-li-galahad-ii-360", name: "Lian Li Galahad II 360", brand: "Lian Li", generation: "360 mm AIO", releaseYear: 2023,
    tagline: "Premium 360 mm cooling for sustained loads.", description: "A 360 mm AIO with high-capacity fans and a refined pump block. Best reserved for high-power CPUs and cases designed for large radiators.",
    highlights: ["360 mm radiator", "High-capacity cooling", "AM5 / LGA1700"],
    specs: { cooler: { type: "aio", heightMm: 65, radiatorMm: 360, sockets: ["AM4", "AM5", "LGA1700"], tdpRating: 340 } },
    detailSpecs: [{ label: "Type", value: "360 mm AIO" }, { label: "Radiator", value: "360 mm" }, { label: "Fans", value: "3× 120 mm PWM" }, { label: "TDP target", value: "340 W" }, { label: "Sockets", value: "AM4 / AM5 / LGA1700" }, { label: "RGB", value: "Yes" }],
    price: [1850, 1350], performance: { gaming: 52, productivity: 57, multitasking: 48, ai: 38, video: 54, render: 49, upgrade: 48 },
    power: { tdp: 14, loadEstimate: 16 }, warrantyMonths: 60, useCases: ["gaming-4k", "workstation", "3d-modeling", "video-editing", "deep-learning", "local-llm"],
  }),
];

export const FANS: Product[] = [
  fan({
    id: "fans-p12-3", slug: "arctic-p12-pwm-pst-3-pack", name: "Arctic P12 PWM PST (3-pack)", brand: "Arctic", generation: "120 mm case fan", releaseYear: 2021,
    tagline: "Quiet, affordable airflow for any case.", description: "Three static-pressure focused 120 mm fans with PWM sharing. A practical addition when a case includes only one or two fans.",
    highlights: ["3× 120 mm", "PWM PST daisy-chain", "High static pressure"],
    specs: { fans: { sizeMm: 120, count: 3, airflowCfm: 169 } },
    detailSpecs: [{ label: "Size", value: "120 mm" }, { label: "Quantity", value: "3" }, { label: "Airflow", value: "56.3 CFM each" }, { label: "Bearing", value: "Fluid dynamic" }, { label: "Connector", value: "4-pin PWM PST" }, { label: "RGB", value: "No" }],
    price: [280, 190], performance: { gaming: 18, productivity: 19, multitasking: 16, ai: 12, video: 18, render: 16, upgrade: 22 },
    power: { tdp: 6, loadEstimate: 7 }, warrantyMonths: 72, useCases: ["gaming-1080p", "gaming-1440p", "office", "workstation"],
  }),
  fan({
    id: "fans-uni-3", slug: "lian-li-uni-fan-sl-infinity-3-pack", name: "Lian Li UNI Fan SL Infinity (3-pack)", brand: "Lian Li", generation: "120 mm ARGB case fan", releaseYear: 2022,
    tagline: "Daisy-chained ARGB with a premium look.", description: "Three linked 120 mm fans with addressable RGB. A visual upgrade more than a thermal necessity; budget builds should prioritise a better GPU or SSD.",
    highlights: ["3× 120 mm ARGB", "Daisy-chain cabling", "Premium frame design"],
    specs: { fans: { sizeMm: 120, count: 3, airflowCfm: 183 } },
    detailSpecs: [{ label: "Size", value: "120 mm" }, { label: "Quantity", value: "3" }, { label: "Airflow", value: "61.3 CFM each" }, { label: "Lighting", value: "Addressable RGB" }, { label: "Connector", value: "PWM + ARGB" }, { label: "Daisy-chain", value: "Yes" }],
    price: [850, 600], performance: { gaming: 20, productivity: 20, multitasking: 17, ai: 12, video: 19, render: 17, upgrade: 20 },
    power: { tdp: 9, loadEstimate: 10 }, warrantyMonths: 24, useCases: ["gaming-1440p", "video-editing", "workstation"],
  }),
];
