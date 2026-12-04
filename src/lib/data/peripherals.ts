import type { Product } from "@/lib/types";
import { peripheral } from "./products";

const keyboard = peripheral("keyboard");
const mouse = peripheral("mouse");
const net = peripheral("networking");

export const KEYBOARDS: Product[] = [
  keyboard({
    id: "kb-k552", slug: "redragon-k552-kumara", name: "Redragon K552 Kumara", brand: "Redragon", generation: "Mechanical TKL", releaseYear: 2019,
    tagline: "A durable, affordable mechanical starter.", description: "A tenkeyless mechanical keyboard with inexpensive switches and a sturdy frame. A pragmatic first mechanical board without premium features.",
    highlights: ["TKL layout", "Mechanical switches", "Braided cable"],
    specs: { keyboard: { connection: "USB", layout: "TKL", switches: "Redragon mechanical" } },
    detailSpecs: [{ label: "Layout", value: "Tenkeyless" }, { label: "Switches", value: "Mechanical" }, { label: "Connection", value: "USB-C wired" }, { label: "Backlight", value: "Red LED" }, { label: "Keycaps", value: "ABS" }],
    price: [380, 240], performance: { gaming: 25, productivity: 27, multitasking: 20, ai: 10, video: 22, render: 15, upgrade: 22 },
    power: { tdp: 2, loadEstimate: 2 }, warrantyMonths: 12, useCases: ["budget-gaming", "office", "gaming-1080p", "programming"],
  }),
  keyboard({
    id: "kb-keychron-k8", slug: "keychron-k8-wireless", name: "Keychron K8 Wireless", brand: "Keychron", generation: "Mechanical TKL", releaseYear: 2021,
    tagline: "Wireless mechanical comfort for long sessions.", description: "A tenkeyless wireless board with hot-swappable switches and Mac/Windows layouts. A solid upgrade for programmers and writers.",
    highlights: ["Wireless + wired", "Hot-swappable", "Mac / Windows"],
    specs: { keyboard: { connection: "Bluetooth 5.1 / USB-C", layout: "TKL", switches: "Hot-swappable Gateron" } },
    detailSpecs: [{ label: "Layout", value: "Tenkeyless" }, { label: "Switches", value: "Hot-swappable Gateron" }, { label: "Connection", value: "Bluetooth / USB-C" }, { label: "Battery", value: "4000 mAh" }, { label: "Keycaps", value: "PBT" }],
    price: [800, 550], performance: { gaming: 34, productivity: 42, multitasking: 25, ai: 12, video: 30, render: 18, upgrade: 32 },
    power: { tdp: 2, loadEstimate: 2 }, warrantyMonths: 12, useCases: ["programming", "office", "gaming-1080p", "video-editing", "workstation"],
  }),
];

export const MICE: Product[] = [
  mouse({
    id: "mouse-g502", slug: "logitech-g502-hero", name: "Logitech G502 Hero", brand: "Logitech", generation: "Wired gaming mouse", releaseYear: 2018,
    tagline: "A feature-rich mouse with plenty of buttons.", description: "A comfortable, heavier gaming mouse with adjustable weights and many programmable buttons. It is excellent for strategy and productivity, less ideal for ultra-light FPS play.",
    highlights: ["25K DPI sensor", "11 programmable buttons", "Adjustable weights"],
    specs: { mouse: { connection: "USB", dpi: 25600 } },
    detailSpecs: [{ label: "Sensor", value: "Hero 25K" }, { label: "DPI", value: "Up to 25,600" }, { label: "Buttons", value: "11" }, { label: "Weight", value: "121 g + weights" }, { label: "Connection", value: "USB" }],
    price: [450, 300], performance: { gaming: 32, productivity: 38, multitasking: 28, ai: 10, video: 27, render: 18, upgrade: 25 },
    power: { tdp: 2, loadEstimate: 2 }, warrantyMonths: 24, useCases: ["budget-gaming", "office", "programming", "gaming-1080p"],
  }),
  mouse({
    id: "mouse-viper", slug: "razer-viper-v3-hyperspeed", name: "Razer Viper V3 HyperSpeed", brand: "Razer", generation: "Wireless gaming mouse", releaseYear: 2023,
    tagline: "A lightweight wireless mouse built for speed.", description: "A 59 g wireless mouse with a high-performance sensor and long battery life. Best suited to competitive shooters and players who prefer a light shell.",
    highlights: ["59 g", "Wireless 2.4 GHz", "Focus Pro 30K sensor"],
    specs: { mouse: { connection: "2.4 GHz wireless", dpi: 30000 } },
    detailSpecs: [{ label: "Sensor", value: "Focus Pro 30K" }, { label: "DPI", value: "Up to 30,000" }, { label: "Weight", value: "59 g" }, { label: "Battery", value: "Up to 280 h" }, { label: "Connection", value: "2.4 GHz USB dongle" }],
    price: [950, 680], performance: { gaming: 48, productivity: 36, multitasking: 28, ai: 10, video: 30, render: 18, upgrade: 38 },
    power: { tdp: 2, loadEstimate: 2 }, warrantyMonths: 24, useCases: ["competitive-gaming", "gaming-1080p", "gaming-1440p", "programming"],
  }),
];

export const NETWORKING: Product[] = [
  net({
    id: "net-tx50e", slug: "tp-link-archer-tx50e-wifi-6", name: "TP-Link Archer TX50E WiFi 6", brand: "TP-Link", generation: "PCIe WiFi 6", releaseYear: 2021,
    tagline: "Add Wi-Fi 6 to a desktop without cable runs.", description: "A PCIe Wi-Fi 6 adapter with Bluetooth 5. A practical choice where Ethernet is unavailable; wired remains preferable for competitive gaming.",
    highlights: ["Wi-Fi 6", "Bluetooth 5.0", "PCIe x1"],
    specs: { networking: { connection: "PCIe x1", wifiStandard: "Wi-Fi 6 (802.11ax)", speedMbps: 2400 } },
    detailSpecs: [{ label: "Interface", value: "PCIe x1" }, { label: "Wi-Fi", value: "Wi-Fi 6 dual-band" }, { label: "Speed", value: "Up to 2400 Mbps" }, { label: "Bluetooth", value: "5.0" }, { label: "Antennas", value: "2× external" }],
    price: [420, 280], performance: { gaming: 18, productivity: 24, multitasking: 22, ai: 12, video: 20, render: 14, upgrade: 28 },
    power: { tdp: 4, loadEstimate: 5 }, warrantyMonths: 24, useCases: ["office", "programming", "budget-gaming", "gaming-1080p"],
  }),
  net({
    id: "net-usb-wifi", slug: "tp-link-archer-tx20u-plus", name: "TP-Link Archer TX20U Plus WiFi 6", brand: "TP-Link", generation: "USB WiFi 6", releaseYear: 2022,
    tagline: "A plug-in wireless upgrade for any desktop.", description: "A USB Wi-Fi 6 adapter that avoids opening the case. Convenient, though sustained throughput and latency are generally less consistent than PCIe.",
    highlights: ["USB 3.0", "Wi-Fi 6", "No case access needed"],
    specs: { networking: { connection: "USB 3.0", wifiStandard: "Wi-Fi 6 (802.11ax)", speedMbps: 1800 } },
    detailSpecs: [{ label: "Interface", value: "USB 3.0" }, { label: "Wi-Fi", value: "Wi-Fi 6 dual-band" }, { label: "Speed", value: "Up to 1800 Mbps" }, { label: "Antenna", value: "Adjustable external" }, { label: "Driver", value: "Windows / Linux" }],
    price: [220, 140], performance: { gaming: 14, productivity: 20, multitasking: 18, ai: 10, video: 18, render: 12, upgrade: 20 },
    power: { tdp: 2, loadEstimate: 3 }, warrantyMonths: 24, useCases: ["office", "programming", "budget-gaming"],
  }),
];
