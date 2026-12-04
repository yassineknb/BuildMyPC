import type { Product } from "@/lib/types";
import { psu } from "./products";

export const PSUS: Product[] = [
  psu({
    id: "psu-cv550", slug: "corsair-cv550-550w-bronze", name: "Corsair CV550 550W Bronze", brand: "Corsair", generation: "80+ Bronze", releaseYear: 2020,
    tagline: "Basic power for an entry-level system.", description: "A non-modular 550 W unit with 80+ Bronze efficiency. Adequate for low-power builds, but avoid pairing it with high transient spikes or a modern flagship GPU.",
    highlights: ["550 W", "80+ Bronze", "Non-modular"],
    specs: { psu: { wattage: 550, efficiency: "80+ Bronze", modular: "Non-modular", lengthMm: 140, pcie8Pin: 2, twelveVhpwr: false } },
    detailSpecs: [{ label: "Wattage", value: "550 W" }, { label: "Efficiency", value: "80+ Bronze" }, { label: "Modularity", value: "Non-modular" }, { label: "PCIe 8-pin", value: "2" }, { label: "12VHPWR", value: "No" }, { label: "Warranty", value: "3 years" }],
    price: [520, 330], performance: { gaming: 25, productivity: 30, multitasking: 26, ai: 20, video: 28, render: 24, upgrade: 18 },
    power: { tdp: 0, loadEstimate: 0 }, warrantyMonths: 36, useCases: ["office", "budget-gaming"],
  }),
  psu({
    id: "psu-mag650", slug: "msi-mag-a650bn-650w-bronze", name: "MSI MAG A650BN 650W Bronze", brand: "MSI", generation: "80+ Bronze", releaseYear: 2022,
    tagline: "A sensible 650 W value unit.", description: "A 650 W Bronze PSU with two PCIe 8-pin connectors. Suitable for mid-range GPUs, with enough headroom for an i5 or Ryzen 5 build.",
    highlights: ["650 W", "80+ Bronze", "2× PCIe 8-pin"],
    specs: { psu: { wattage: 650, efficiency: "80+ Bronze", modular: "Non-modular", lengthMm: 150, pcie8Pin: 2, twelveVhpwr: false } },
    detailSpecs: [{ label: "Wattage", value: "650 W" }, { label: "Efficiency", value: "80+ Bronze" }, { label: "Modularity", value: "Non-modular" }, { label: "PCIe 8-pin", value: "2" }, { label: "12VHPWR", value: "No" }, { label: "Warranty", value: "5 years" }],
    price: [690, 450], performance: { gaming: 34, productivity: 38, multitasking: 32, ai: 28, video: 36, render: 32, upgrade: 26 },
    power: { tdp: 0, loadEstimate: 0 }, warrantyMonths: 60, useCases: ["budget-gaming", "gaming-1080p", "office", "programming"],
  }),
  psu({
    id: "psu-rme750", slug: "corsair-rm750e-750w-gold", name: "Corsair RM750e 750W Gold", brand: "Corsair", generation: "ATX 3.0", releaseYear: 2023,
    tagline: "Efficient, quiet power with modern connectors.", description: "A fully modular 750 W Gold unit with ATX 3.0 support and a 12VHPWR cable. A strong match for RTX 4070-class cards and quiet gaming builds.",
    highlights: ["750 W", "80+ Gold", "ATX 3.0 / 12VHPWR"],
    specs: { psu: { wattage: 750, efficiency: "80+ Gold", modular: "Fully modular", lengthMm: 140, pcie8Pin: 4, twelveVhpwr: true } },
    detailSpecs: [{ label: "Wattage", value: "750 W" }, { label: "Efficiency", value: "80+ Gold" }, { label: "Modularity", value: "Fully modular" }, { label: "PCIe 8-pin", value: "4" }, { label: "12VHPWR", value: "Yes" }, { label: "Warranty", value: "7 years" }],
    price: [1150, 820], performance: { gaming: 52, productivity: 58, multitasking: 48, ai: 44, video: 54, render: 50, upgrade: 48 },
    power: { tdp: 0, loadEstimate: 0 }, warrantyMonths: 84, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "workstation", "programming", "3d-modeling"],
  }),
  psu({
    id: "psu-focus850", slug: "seasonic-focus-gx-850-850w-gold", name: "Seasonic Focus GX-850 850W Gold", brand: "Seasonic", generation: "ATX 3.0", releaseYear: 2023,
    tagline: "A conservative, high-quality 850 W foundation.", description: "A fully modular Gold unit with excellent build quality and ATX 3.0 support. Good headroom for transients from higher-tier GPUs.",
    highlights: ["850 W", "80+ Gold", "10-year warranty"],
    specs: { psu: { wattage: 850, efficiency: "80+ Gold", modular: "Fully modular", lengthMm: 140, pcie8Pin: 4, twelveVhpwr: true } },
    detailSpecs: [{ label: "Wattage", value: "850 W" }, { label: "Efficiency", value: "80+ Gold" }, { label: "Modularity", value: "Fully modular" }, { label: "PCIe 8-pin", value: "4" }, { label: "12VHPWR", value: "Yes" }, { label: "Warranty", value: "10 years" }],
    price: [1450, 1080], performance: { gaming: 58, productivity: 64, multitasking: 54, ai: 50, video: 60, render: 56, upgrade: 58 },
    power: { tdp: 0, loadEstimate: 0 }, warrantyMonths: 120, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "workstation", "3d-modeling", "deep-learning", "local-llm"],
  }),
  psu({
    id: "psu-rm1000e", slug: "corsair-rm1000e-1000w-gold", name: "Corsair RM1000e 1000W Gold", brand: "Corsair", generation: "ATX 3.0", releaseYear: 2023,
    tagline: "Headroom for flagship GPUs and workstations.", description: "A fully modular 1000 W Gold PSU for high-end RTX 4090-class builds. Buy only if your workload genuinely needs the capacity.",
    highlights: ["1000 W", "80+ Gold", "12VHPWR + 4× PCIe"],
    specs: { psu: { wattage: 1000, efficiency: "80+ Gold", modular: "Fully modular", lengthMm: 140, pcie8Pin: 4, twelveVhpwr: true } },
    detailSpecs: [{ label: "Wattage", value: "1000 W" }, { label: "Efficiency", value: "80+ Gold" }, { label: "Modularity", value: "Fully modular" }, { label: "PCIe 8-pin", value: "4" }, { label: "12VHPWR", value: "Yes" }, { label: "Warranty", value: "10 years" }],
    price: [1950, 1500], performance: { gaming: 62, productivity: 68, multitasking: 58, ai: 56, video: 64, render: 60, upgrade: 70 },
    power: { tdp: 0, loadEstimate: 0 }, warrantyMonths: 120, useCases: ["gaming-4k", "workstation", "deep-learning", "local-llm", "3d-modeling", "video-editing"],
  }),
];
