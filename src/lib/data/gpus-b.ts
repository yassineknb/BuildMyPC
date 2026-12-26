import type { Product } from "@/lib/types";
import { gpu } from "./products";

export const GPUS_B: Product[] = [
  gpu({
    id: "gpu-rx-7800-xt", slug: "amd-radeon-rx-7800-xt", name: "AMD Radeon RX 7800 XT", brand: "AMD", generation: "RDNA 3", releaseYear: 2023,
    tagline: "Generous 16 GB for raster-first 1440p.", description: "A strong raster performer with 16 GB of memory. Excellent value for pure gaming at 1440p; CUDA-only tooling is not an option on this platform.",
    highlights: ["16 GB GDDR6", "Strong raster performance", "RDNA 3 media engine"],
    specs: { gpu: { vramGb: 16, memoryType: "GDDR6", lengthMm: 267, tdp: 263, recommendedPsu: 700, powerConnectors: "2× 8-pin", pcie: "PCIe 4.0 x16", rayTracing: true, aiAcceleration: "ROCm" } },
    detailSpecs: [{ label: "Memory", value: "16 GB GDDR6" }, { label: "Board power", value: "263 W" }, { label: "Length", value: "267 mm" }, { label: "Power connector", value: "2× 8-pin" }, { label: "Interface", value: "PCIe 4.0 x16" }, { label: "Ray tracing", value: "Yes" }],
    price: [6900, 5500], performance: { gaming: 77, productivity: 55, multitasking: 28, ai: 48, video: 64, render: 51, upgrade: 34 },
    power: { tdp: 263, loadEstimate: 292 }, warrantyMonths: 24, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "3d-modeling"],
  }),
  gpu({
    id: "gpu-rtx-4070-ti-super", slug: "nvidia-geforce-rtx-4070-ti-super", name: "NVIDIA GeForce RTX 4070 Ti Super", brand: "NVIDIA", generation: "Ada Lovelace", releaseYear: 2024,
    tagline: "Creator-grade 16 GB without flagship pricing.", description: "A high-performance 16 GB GPU for 1440p high refresh and entry 4K. Its memory capacity and CUDA support make it a serious choice for editing and AI workloads.",
    highlights: ["16 GB GDDR6X", "CUDA + DLSS 3", "Comfortable 1440p / entry 4K"],
    specs: { gpu: { vramGb: 16, memoryType: "GDDR6X", lengthMm: 305, tdp: 285, recommendedPsu: 750, powerConnectors: "1× 16-pin (12VHPWR)", pcie: "PCIe 4.0 x16", rayTracing: true, aiAcceleration: "CUDA" } },
    detailSpecs: [{ label: "Memory", value: "16 GB GDDR6X" }, { label: "Board power", value: "285 W" }, { label: "Length", value: "305 mm" }, { label: "Power connector", value: "1× 16-pin" }, { label: "Interface", value: "PCIe 4.0 x16" }, { label: "Ray tracing", value: "Yes" }],
    price: [9450, 7800], performance: { gaming: 88, productivity: 70, multitasking: 34, ai: 79, video: 82, render: 71, upgrade: 46 },
    power: { tdp: 285, loadEstimate: 310 }, warrantyMonths: 36, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "3d-modeling", "machine-learning", "deep-learning", "local-llm", "workstation"],
  }),
  gpu({
    id: "gpu-rtx-4080-super", slug: "nvidia-geforce-rtx-4080-super", name: "NVIDIA GeForce RTX 4080 Super", brand: "NVIDIA", generation: "Ada Lovelace", releaseYear: 2024,
    tagline: "4K gaming and professional creative headroom.", description: "A 16 GB flagship-adjacent card for 4K gaming, heavy timelines and larger AI models. It requires a high-quality 850 W-class PSU and a spacious case.",
    highlights: ["16 GB GDDR6X", "Excellent 4K performance", "High-end CUDA throughput"],
    specs: { gpu: { vramGb: 16, memoryType: "GDDR6X", lengthMm: 310, tdp: 320, recommendedPsu: 850, powerConnectors: "1× 16-pin (12VHPWR)", pcie: "PCIe 4.0 x16", rayTracing: true, aiAcceleration: "CUDA" } },
    detailSpecs: [{ label: "Memory", value: "16 GB GDDR6X" }, { label: "Board power", value: "320 W" }, { label: "Length", value: "310 mm" }, { label: "Power connector", value: "1× 16-pin" }, { label: "Interface", value: "PCIe 4.0 x16" }, { label: "Ray tracing", value: "Yes" }],
    price: [13500, 11200], performance: { gaming: 95, productivity: 80, multitasking: 38, ai: 87, video: 91, render: 82, upgrade: 52 },
    power: { tdp: 320, loadEstimate: 348 }, warrantyMonths: 36, useCases: ["gaming-4k", "gaming-1440p", "video-editing", "3d-modeling", "deep-learning", "local-llm", "workstation"],
  }),
  gpu({
    id: "gpu-rx-9070-xt", slug: "amd-radeon-rx-9070-xt", name: "AMD Radeon RX 9070 XT", brand: "AMD", generation: "RDNA 4", releaseYear: 2025,
    tagline: "RDNA 4 raster value with 16 GB.", description: "A current-generation Radeon with 16 GB and improved ray tracing. It is a compelling pure-gaming option at 1440p, while CUDA-dependent AI tools remain off the table.",
    highlights: ["16 GB GDDR6", "RDNA 4 ray tracing", "Strong 1440p raster value"],
    specs: { gpu: { vramGb: 16, memoryType: "GDDR6", lengthMm: 331, tdp: 304, recommendedPsu: 750, powerConnectors: "2× 8-pin", pcie: "PCIe 5.0 x16", rayTracing: true, aiAcceleration: "ROCm" } },
    detailSpecs: [{ label: "Memory", value: "16 GB GDDR6" }, { label: "Board power", value: "304 W" }, { label: "Length", value: "304 mm" }, { label: "Power connector", value: "2× 8-pin" }, { label: "Interface", value: "PCIe 5.0 x16" }, { label: "Ray tracing", value: "Yes" }],
    price: [8200, 6900], performance: { gaming: 82, productivity: 61, multitasking: 30, ai: 52, video: 70, render: 57, upgrade: 41 },
    power: { tdp: 304, loadEstimate: 335 }, warrantyMonths: 24, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "3d-modeling"],
  }),
  gpu({
    id: "gpu-rtx-5070", slug: "nvidia-geforce-rtx-5070", name: "NVIDIA GeForce RTX 5070", brand: "NVIDIA", generation: "Blackwell", releaseYear: 2025,
    tagline: "Blackwell efficiency for 1440p and local AI.", description: "A current-generation 12 GB card with DLSS 4 and improved tensor throughput. It fits high-refresh 1440p builds and entry-level AI experiments without flagship power demands.",
    highlights: ["12 GB GDDR7", "DLSS 4 Multi Frame Generation", "PCIe 5.0 platform"],
    specs: { gpu: { vramGb: 12, memoryType: "GDDR7", lengthMm: 303, tdp: 250, recommendedPsu: 650, powerConnectors: "1× 16-pin (12V-2x6)", pcie: "PCIe 5.0 x16", rayTracing: true, aiAcceleration: "CUDA" } },
    detailSpecs: [{ label: "Memory", value: "12 GB GDDR7" }, { label: "Board power", value: "250 W" }, { label: "Length", value: "280 mm" }, { label: "Power connector", value: "1× 16-pin" }, { label: "Interface", value: "PCIe 5.0 x16" }, { label: "Ray tracing", value: "Yes" }],
    price: [7350, 6100], performance: { gaming: 83, productivity: 68, multitasking: 32, ai: 73, video: 77, render: 62, upgrade: 45 },
    power: { tdp: 250, loadEstimate: 278 }, warrantyMonths: 36, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "machine-learning", "local-llm", "3d-modeling"],
  }),
  gpu({
    id: "gpu-rtx-4090", slug: "nvidia-geforce-rtx-4090", name: "NVIDIA GeForce RTX 4090", brand: "NVIDIA", generation: "Ada Lovelace", releaseYear: 2022,
    tagline: "The no-compromise 24 GB desktop GPU.", description: "A halo product for 4K gaming, 3D rendering and AI. It is expensive, large and power-hungry; the premium is only justified by workloads that use its memory and compute.",
    highlights: ["24 GB GDDR6X", "Top-tier CUDA performance", "Large triple-slot design"],
    specs: { gpu: { vramGb: 24, memoryType: "GDDR6X", lengthMm: 358, tdp: 450, recommendedPsu: 1000, powerConnectors: "1× 16-pin (12VHPWR)", pcie: "PCIe 4.0 x16", rayTracing: true, aiAcceleration: "CUDA" } },
    detailSpecs: [{ label: "Memory", value: "24 GB GDDR6X" }, { label: "Board power", value: "450 W" }, { label: "Length", value: "336 mm" }, { label: "Power connector", value: "1× 16-pin" }, { label: "Interface", value: "PCIe 4.0 x16" }, { label: "Ray tracing", value: "Yes" }],
    price: [22000, 18200], performance: { gaming: 100, productivity: 93, multitasking: 42, ai: 98, video: 100, render: 97, upgrade: 58 },
    power: { tdp: 450, loadEstimate: 490 }, warrantyMonths: 36, useCases: ["gaming-4k", "deep-learning", "local-llm", "workstation", "3d-modeling", "video-editing"],
  }),
];
