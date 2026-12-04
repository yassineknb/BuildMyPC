import type { Product } from "@/lib/types";
import { mb } from "./products";

export const MOTHERBOARDS: Product[] = [
  mb({
    id: "mb-h610m-ddr4", slug: "msi-pro-h610m-e-ddr4", name: "MSI PRO H610M-E DDR4", brand: "MSI", generation: "Intel 600 series", releaseYear: 2022,
    tagline: "A no-frills LGA1700 board for tight budgets.", description: "Basic connectivity, two memory slots and a single M.2 socket. Suitable for a stock-cooled i3 or i5 build with no overclocking ambitions.",
    highlights: ["LGA1700", "2× DDR4 slots", "1× M.2 Gen3"],
    specs: { motherboard: { socket: "LGA1700", chipset: "H610", formFactor: "mATX", memoryType: "DDR4", memorySlots: 2, maxMemoryGb: 64, m2Slots: 1, sataPorts: 4, pcieVersion: "PCIe 4.0", wifi: null, biosNote: "May require a BIOS update for 14th-gen CPUs depending on manufacturing date." } },
    detailSpecs: [{ label: "Socket", value: "LGA1700" }, { label: "Chipset", value: "H610" }, { label: "Form factor", value: "mATX" }, { label: "Memory", value: "2× DDR4, up to 64 GB" }, { label: "M.2", value: "1× PCIe 3.0 x4" }, { label: "Network", value: "1 GbE" }],
    price: [750, 480], performance: { gaming: 30, productivity: 30, multitasking: 25, ai: 20, video: 28, render: 25, upgrade: 22 },
    power: { tdp: 30, loadEstimate: 35 }, warrantyMonths: 24, useCases: ["office", "budget-gaming", "programming"],
  }),
  mb({
    id: "mb-b760m-d4", slug: "asus-prime-b760m-k-d4", name: "ASUS Prime B760M-K D4", brand: "ASUS", generation: "Intel 700 series", releaseYear: 2023,
    tagline: "A balanced DDR4 platform with modern connectivity.", description: "A compact B760 board with two M.2 slots and support for 12th to 14th-gen Intel CPUs. A sensible value pick when DDR4 pricing matters.",
    highlights: ["LGA1700", "2× M.2 slots", "2.5 Gb Ethernet"],
    specs: { motherboard: { socket: "LGA1700", chipset: "B760", formFactor: "mATX", memoryType: "DDR4", memorySlots: 2, maxMemoryGb: 64, m2Slots: 2, sataPorts: 4, pcieVersion: "PCIe 4.0", wifi: null, biosNote: "Supports 14th-gen Core with the latest BIOS; verify revision before purchase." } },
    detailSpecs: [{ label: "Socket", value: "LGA1700" }, { label: "Chipset", value: "B760" }, { label: "Form factor", value: "mATX" }, { label: "Memory", value: "2× DDR4, up to 64 GB" }, { label: "M.2", value: "1× Gen4 + 1× Gen3" }, { label: "Network", value: "2.5 GbE" }],
    price: [1150, 820], performance: { gaming: 38, productivity: 40, multitasking: 34, ai: 26, video: 38, render: 32, upgrade: 34 },
    power: { tdp: 38, loadEstimate: 42 }, warrantyMonths: 36, useCases: ["budget-gaming", "gaming-1080p", "programming", "office", "video-editing"],
  }),
  mb({
    id: "mb-b760-atx-d5", slug: "asus-tuf-gaming-b760-plus-wifi-d5", name: "ASUS TUF Gaming B760-Plus WIFI D5", brand: "ASUS", generation: "Intel 700 series", releaseYear: 2023,
    tagline: "A full-size DDR5 board with strong VRMs.", description: "ATX expansion, Wi-Fi 6, three M.2 slots and a robust power delivery design for i5 and i7 builds. A solid foundation for a long-lived Intel system.",
    highlights: ["LGA1700", "4× DDR5 slots", "Wi-Fi 6 + 2.5 GbE"],
    specs: { motherboard: { socket: "LGA1700", chipset: "B760", formFactor: "ATX", memoryType: "DDR5", memorySlots: 4, maxMemoryGb: 192, m2Slots: 3, sataPorts: 4, pcieVersion: "PCIe 5.0", wifi: "Wi-Fi 6", biosNote: "Supports 14th-gen Core out of the box on current revisions." } },
    detailSpecs: [{ label: "Socket", value: "LGA1700" }, { label: "Chipset", value: "B760" }, { label: "Form factor", value: "ATX" }, { label: "Memory", value: "4× DDR5, up to 192 GB" }, { label: "M.2", value: "3 slots" }, { label: "Network", value: "Wi-Fi 6 + 2.5 GbE" }],
    price: [2300, 1750], performance: { gaming: 50, productivity: 52, multitasking: 47, ai: 34, video: 49, render: 43, upgrade: 55 },
    power: { tdp: 45, loadEstimate: 50 }, warrantyMonths: 36, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "workstation", "programming", "3d-modeling"],
  }),
  mb({
    id: "mb-b550m", slug: "msi-mag-b550m-mortar-max-wifi", name: "MSI MAG B550M Mortar Max WiFi", brand: "MSI", generation: "AMD 500 series", releaseYear: 2022,
    tagline: "A refined AM4 board for value gaming builds.", description: "Strong VRMs, Wi-Fi 6 and a practical mATX layout. It supports Ryzen 5000 out of the box on most revisions and is ideal for a used AM4 upgrade.",
    highlights: ["AM4", "Wi-Fi 6", "Solid VRM for Ryzen 7"],
    specs: { motherboard: { socket: "AM4", chipset: "B550", formFactor: "mATX", memoryType: "DDR4", memorySlots: 4, maxMemoryGb: 128, m2Slots: 2, sataPorts: 6, pcieVersion: "PCIe 4.0", wifi: "Wi-Fi 6", biosNote: "Ryzen 5000 support generally present; older stock may need a BIOS update." } },
    detailSpecs: [{ label: "Socket", value: "AM4" }, { label: "Chipset", value: "B550" }, { label: "Form factor", value: "mATX" }, { label: "Memory", value: "4× DDR4, up to 128 GB" }, { label: "M.2", value: "2 slots" }, { label: "Network", value: "Wi-Fi 6 + 2.5 GbE" }],
    price: [1250, 880], performance: { gaming: 42, productivity: 43, multitasking: 38, ai: 28, video: 41, render: 36, upgrade: 42 },
    power: { tdp: 40, loadEstimate: 46 }, warrantyMonths: 36, useCases: ["budget-gaming", "gaming-1080p", "programming", "video-editing", "office"],
  }),
  mb({
    id: "mb-b650m", slug: "msi-pro-b650m-p", name: "MSI PRO B650M-P", brand: "MSI", generation: "AMD 600 series", releaseYear: 2023,
    tagline: "The practical entry to AM5 and DDR5.", description: "A compact AM5 board with two M.2 slots and a clear upgrade path to future Ryzen generations. Basic but dependable for a 7600 or 7800X3D build.",
    highlights: ["AM5", "DDR5", "2× M.2 slots"],
    specs: { motherboard: { socket: "AM5", chipset: "B650", formFactor: "mATX", memoryType: "DDR5", memorySlots: 4, maxMemoryGb: 192, m2Slots: 2, sataPorts: 4, pcieVersion: "PCIe 4.0", wifi: null, biosNote: "AM5 boards may need a BIOS update for the newest CPU generations." } },
    detailSpecs: [{ label: "Socket", value: "AM5" }, { label: "Chipset", value: "B650" }, { label: "Form factor", value: "mATX" }, { label: "Memory", value: "4× DDR5, up to 192 GB" }, { label: "M.2", value: "2 slots" }, { label: "Network", value: "2.5 GbE" }],
    price: [1450, 1100], performance: { gaming: 45, productivity: 46, multitasking: 40, ai: 30, video: 44, render: 39, upgrade: 62 },
    power: { tdp: 40, loadEstimate: 46 }, warrantyMonths: 36, useCases: ["gaming-1080p", "gaming-1440p", "programming", "machine-learning", "video-editing"],
  }),
  mb({
    id: "mb-b650-atx", slug: "asus-tuf-gaming-b650-plus-wifi", name: "ASUS TUF Gaming B650-Plus WIFI", brand: "ASUS", generation: "AMD 600 series", releaseYear: 2023,
    tagline: "An ATX AM5 base for gaming and creator builds.", description: "A well-rounded AM5 board with Wi-Fi 6, three M.2 slots and robust power delivery. A sensible pairing for Ryzen 7 and Ryzen 9 processors.",
    highlights: ["AM5", "3× M.2 slots", "Wi-Fi 6 + 2.5 GbE"],
    specs: { motherboard: { socket: "AM5", chipset: "B650", formFactor: "ATX", memoryType: "DDR5", memorySlots: 4, maxMemoryGb: 192, m2Slots: 3, sataPorts: 4, pcieVersion: "PCIe 5.0", wifi: "Wi-Fi 6", biosNote: "Latest BIOS recommended for 9000-series and high-capacity DDR5 kits." } },
    detailSpecs: [{ label: "Socket", value: "AM5" }, { label: "Chipset", value: "B650" }, { label: "Form factor", value: "ATX" }, { label: "Memory", value: "4× DDR5, up to 192 GB" }, { label: "M.2", value: "3 slots" }, { label: "Network", value: "Wi-Fi 6 + 2.5 GbE" }],
    price: [2350, 1800], performance: { gaming: 54, productivity: 56, multitasking: 50, ai: 38, video: 53, render: 47, upgrade: 72 },
    power: { tdp: 48, loadEstimate: 54 }, warrantyMonths: 36, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "workstation", "3d-modeling", "deep-learning", "local-llm"],
  }),
];
