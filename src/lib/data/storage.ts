import type { Product } from "@/lib/types";
import { storage } from "./products";

// Kingston NV3 M.2 2280 specifications https://www.kingston.com/datasheets/SNV3S_en.pdf
function nv3(suffix:string, capacityGb:number, readMbps:number, writeMbps:number) {
  const capacity=capacityGb<1000 ? "500 GB" : (capacityGb/1000)+" TB";
  return storage({
    id:"ssd-nv3-"+suffix, slug:"kingston-nv3-"+suffix+"-nvme", name:"Kingston NV3 "+capacity+" NVMe",
    brand:"Kingston", generation:"PCIe 4.0", releaseYear:2024,
    tagline:"A compact SSD for your system and games.",
    description:"Fits an M.2 2280 slot with NVMe support. Check that your motherboard has a free slot before buying.",
    highlights:[capacity,"PCIe 4.0 x4","M.2 2280"],
    specs:{storage:{kind:"nvme",capacityGb,interface:"PCIe 4.0 x4",formFactor:"M.2 2280",pcieGen:4,readMbps,writeMbps,dram:false}},
    detailSpecs:[{label:"Capacity",value:capacity},{label:"Form factor",value:"M.2 2280"},{label:"Interface",value:"PCIe 4.0 x4 NVMe"},{label:"Sequential read",value:readMbps+" MB/s"},{label:"Sequential write",value:writeMbps+" MB/s"}],
    price:[null,null], performance:{gaming:48,productivity:51,multitasking:32,ai:25,video:46,render:40,upgrade:38},
    power:{tdp:5,loadEstimate:6},warrantyMonths:60,useCases:["office","budget-gaming","programming","gaming-1080p"],
  });
}

export const STORAGE: Product[] = [
  nv3("500",500,5000,3000), nv3("1tb",1000,6000,4000), nv3("2tb",2000,6000,5000),
  storage({
    id: "ssd-nv2-500", slug: "kingston-nv2-500gb", name: "Kingston NV2 500GB NVMe", brand: "Kingston", generation: "PCIe 4.0", releaseYear: 2022,
    tagline: "A low-cost boot drive for essential builds.", description: "A DRAM-less Gen4 SSD with adequate everyday performance. Fine for Windows, apps and a few games, but it fills quickly and slows during long writes.",
    highlights: ["500 GB", "PCIe 4.0 x4", "Budget boot drive"],
    specs: { storage: { kind: "nvme", capacityGb: 500, interface: "PCIe 4.0 x4", formFactor: "M.2 2280", pcieGen: 4, readMbps: 3500, writeMbps: 2100, dram: false } },
    detailSpecs: [{ label: "Capacity", value: "500 GB" }, { label: "Form factor", value: "M.2 2280" }, { label: "Interface", value: "PCIe 4.0 x4 NVMe" }, { label: "Sequential read", value: "3,500 MB/s" }, { label: "Sequential write", value: "2,100 MB/s" }, { label: "DRAM cache", value: "No" }],
    price: [350, 210], performance: { gaming: 35, productivity: 38, multitasking: 24, ai: 20, video: 30, render: 29, upgrade: 28 },
    power: { tdp: 5, loadEstimate: 6 }, warrantyMonths: 36, useCases: ["office", "budget-gaming", "programming", "gaming-1080p"],
  }),
  storage({
    id: "ssd-p3plus-1tb", slug: "crucial-p3-plus-1tb", name: "Crucial P3 Plus 1TB NVMe", brand: "Crucial", generation: "PCIe 4.0", releaseYear: 2022,
    tagline: "A dependable 1 TB value SSD.", description: "A mainstream Gen4 drive with good capacity per dirham. It is not a sustained-workload champion, but works well for gaming and general creation.",
    highlights: ["1 TB", "PCIe 4.0", "Solid everyday value"],
    specs: { storage: { kind: "nvme", capacityGb: 1000, interface: "PCIe 4.0 x4", formFactor: "M.2 2280", pcieGen: 4, readMbps: 5000, writeMbps: 3600, dram: false } },
    detailSpecs: [{ label: "Capacity", value: "1 TB" }, { label: "Form factor", value: "M.2 2280" }, { label: "Interface", value: "PCIe 4.0 x4 NVMe" }, { label: "Sequential read", value: "5,000 MB/s" }, { label: "Sequential write", value: "3,600 MB/s" }, { label: "DRAM cache", value: "No" }],
    price: [650, 430], performance: { gaming: 48, productivity: 51, multitasking: 32, ai: 25, video: 46, render: 40, upgrade: 38 },
    power: { tdp: 6, loadEstimate: 7 }, warrantyMonths: 60, useCases: ["gaming-1080p", "gaming-1440p", "programming", "office", "video-editing"],
  }),
  storage({
    id: "ssd-990pro-1tb", slug: "samsung-990-pro-1tb", name: "Samsung 990 Pro 1TB NVMe", brand: "Samsung", generation: "PCIe 4.0", releaseYear: 2022,
    tagline: "High-end responsiveness and endurance.", description: "A premium Gen4 SSD with strong random performance and power efficiency. A good foundation for a performance PC, though sequential peaks rarely change daily feel.",
    highlights: ["1 TB", "Up to 7,450 MB/s", "Excellent random I/O"],
    specs: { storage: { kind: "nvme", capacityGb: 1000, interface: "PCIe 4.0 x4", formFactor: "M.2 2280", pcieGen: 4, readMbps: 7450, writeMbps: 6900, dram: true } },
    detailSpecs: [{ label: "Capacity", value: "1 TB" }, { label: "Form factor", value: "M.2 2280" }, { label: "Interface", value: "PCIe 4.0 x4 NVMe" }, { label: "Sequential read", value: "7,450 MB/s" }, { label: "Sequential write", value: "6,900 MB/s" }, { label: "DRAM cache", value: "Yes" }],
    price: [1250, 900], performance: { gaming: 62, productivity: 65, multitasking: 46, ai: 34, video: 60, render: 55, upgrade: 50 },
    power: { tdp: 7, loadEstimate: 8 }, warrantyMonths: 60, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "workstation", "3d-modeling", "programming"],
  }),
  storage({
    id: "ssd-sn850x-2tb", slug: "wd-black-sn850x-2tb", name: "WD Black SN850X 2TB NVMe", brand: "Western Digital", generation: "PCIe 4.0", releaseYear: 2023,
    tagline: "Space and speed for large game libraries.", description: "A high-performance 2 TB Gen4 drive with a proven controller. Ideal for large game folders, active video projects and mixed creative work.",
    highlights: ["2 TB", "Up to 7,300 MB/s", "Great for active projects"],
    specs: { storage: { kind: "nvme", capacityGb: 2000, interface: "PCIe 4.0 x4", formFactor: "M.2 2280", pcieGen: 4, readMbps: 7300, writeMbps: 6600, dram: true } },
    detailSpecs: [{ label: "Capacity", value: "2 TB" }, { label: "Form factor", value: "M.2 2280" }, { label: "Interface", value: "PCIe 4.0 x4 NVMe" }, { label: "Sequential read", value: "7,300 MB/s" }, { label: "Sequential write", value: "6,600 MB/s" }, { label: "DRAM cache", value: "Yes" }],
    price: [1850, 1400], performance: { gaming: 66, productivity: 70, multitasking: 56, ai: 43, video: 67, render: 59, upgrade: 58 },
    power: { tdp: 7, loadEstimate: 8 }, warrantyMonths: 60, useCases: ["gaming-1440p", "gaming-4k", "video-editing", "3d-modeling", "workstation", "local-llm"],
  }),
  storage({
    id: "ssd-870evo-1tb", slug: "samsung-870-evo-1tb", name: "Samsung 870 EVO 1TB SATA SSD", brand: "Samsung", generation: "SATA III", releaseYear: 2021,
    tagline: "Reliable SATA storage for older systems.", description: "A proven 2.5-inch SSD for machines without a free M.2 slot. It transforms older PCs but caps out around SATA interface speeds.",
    highlights: ["1 TB", "SATA III", "Wide compatibility"],
    specs: { storage: { kind: "sata-ssd", capacityGb: 1000, interface: "SATA III", formFactor: "2.5-inch", pcieGen: null, readMbps: 560, writeMbps: 530, dram: true } },
    detailSpecs: [{ label: "Capacity", value: "1 TB" }, { label: "Form factor", value: "2.5-inch" }, { label: "Interface", value: "SATA III 6 Gb/s" }, { label: "Sequential read", value: "560 MB/s" }, { label: "Sequential write", value: "530 MB/s" }, { label: "DRAM cache", value: "Yes" }],
    price: [790, 500], performance: { gaming: 31, productivity: 36, multitasking: 22, ai: 16, video: 28, render: 25, upgrade: 32 },
    power: { tdp: 3, loadEstimate: 4 }, warrantyMonths: 60, useCases: ["office", "budget-gaming", "programming"],
  }),
  storage({
    id: "hdd-2tb", slug: "seagate-barracuda-2tb", name: "Seagate Barracuda 2TB HDD", brand: "Seagate", generation: "7200 RPM HDD", releaseYear: 2020,
    tagline: "Affordable bulk storage for archives.", description: "A conventional hard drive suited to backups, media libraries and cold game storage. Do not use it as a Windows boot drive in a new build.",
    highlights: ["2 TB", "7200 RPM", "Bulk archive storage"],
    specs: { storage: { kind: "hdd", capacityGb: 2000, interface: "SATA III", formFactor: "3.5-inch", pcieGen: null, readMbps: 190, writeMbps: 180, dram: false } },
    detailSpecs: [{ label: "Capacity", value: "2 TB" }, { label: "Form factor", value: "3.5-inch" }, { label: "Interface", value: "SATA III" }, { label: "Spindle speed", value: "7200 RPM" }, { label: "Cache", value: "256 MB" }, { label: "Best use", value: "Backups and archives" }],
    price: [550, 310], performance: { gaming: 8, productivity: 14, multitasking: 9, ai: 5, video: 12, render: 10, upgrade: 24 },
    power: { tdp: 7, loadEstimate: 9 }, warrantyMonths: 24, useCases: ["office", "workstation", "video-editing", "data-science"],
  }),
];
