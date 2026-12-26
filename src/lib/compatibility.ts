import type { CategoryId, CompatibilityIssue, CompatibilityResult, Product } from "@/lib/types";
import { CORE_CATEGORIES } from "@/lib/catalog";

export type Parts = Partial<Record<CategoryId, Product>>;

export function calculatePower(parts: Parts): number {
  let watts = 0;
  if (parts.cpu) watts += parts.cpu.power.loadEstimate;
  if (parts.gpu) watts += parts.gpu.power.loadEstimate;
  if (parts.motherboard) watts += 22;
  if (parts.ram) watts += Math.max(4, parts.ram.power.tdp);
  if (parts.storage) watts += Math.max(3, parts.storage.power.tdp);
  if (parts.cooler) watts += Math.max(3, parts.cooler.power.tdp);
  if (parts.fans) watts += parts.fans.power.loadEstimate;
  if (parts.keyboard) watts += 2;
  if (parts.mouse) watts += 1;
  if (parts.networking) watts += parts.networking.power.loadEstimate;
  return watts ? Math.round(watts+28) : 0;
}

export function recommendedPsu(parts: Parts): number {
  const load = calculatePower(parts);
  const transient = Math.ceil((load * 1.55) / 50) * 50;
  return Math.max(parts.gpu?.specs.gpu?.recommendedPsu ?? 0, transient);
}

function issue(code: string, severity: CompatibilityIssue["severity"], category: CompatibilityIssue["category"], params?: Record<string, string | number>): CompatibilityIssue {
  return { id: code + "-" + category, code, severity, category, params };
}

export function analyzeCompatibility(parts: Parts): CompatibilityResult {
  const issues: CompatibilityIssue[] = [];
  const missing = CORE_CATEGORIES.filter((category) => !parts[category]);

  if (missing.length > 0) {
    for (const category of missing) {
      issues.push(issue("missing_component", "info", category, { category }));
    }
  }

  const cpu = parts.cpu?.specs.cpu;
  const board = parts.motherboard?.specs.motherboard;
  const memory = parts.ram?.specs.ram;
  const gpu = parts.gpu?.specs.gpu;
  const psu = parts.psu?.specs.psu;
  const pcCase = parts.case?.specs.case;
  const cooler = parts.cooler?.specs.cooler;
  const storage = parts.storage?.specs.storage;
  const monitor = parts.monitor?.specs.monitor;
  const fans = parts.fans?.specs.fans;

  if (cpu && board) {
    if (cpu.socket !== board.socket) {
      issues.push(issue("socket_mismatch", "error", "cpu", { cpuSocket: cpu.socket, boardSocket: board.socket }));
    }
    if (!cpu.memorySupport.includes(board.memoryType)) {
      issues.push(issue("cpu_memory_mismatch", "error", "motherboard", { boardType: board.memoryType, supported: cpu.memorySupport.join(" / ") }));
    }
    if (board.biosNote && board.biosNote.toLowerCase().includes("bios") && (!board.biosNote.includes("14th-gen")||/i[3579]-14/.test(parts.cpu?.name??""))) {
      issues.push(issue("bios_check", "warning", "motherboard", { note: board.biosNote }));
    }
  }

  if (board && memory) {
    if (board.memoryType !== memory.type) {
      issues.push(issue("ram_type_mismatch", "error", "ram", { ramType: memory.type, boardType: board.memoryType }));
    }
    if (memory.modules > board.memorySlots) {
      issues.push(issue("ram_slots_exceeded", "error", "ram", { modules: memory.modules, slots: board.memorySlots }));
    }
    if (memory.capacityGb > board.maxMemoryGb) {
      issues.push(issue("ram_capacity_exceeded", "error", "ram", { capacity: memory.capacityGb, max: board.maxMemoryGb }));
    }
    if (memory.modules === 1 && memory.capacityGb >= 16) {
      issues.push(issue("single_channel", "warning", "ram"));
    }
    if (memory.type === "DDR5" && memory.speedMts >= 6400) {
      issues.push(issue("memory_speed_validation", "warning", "ram"));
    }
  }

  if (board && pcCase) {
    if (!pcCase.formFactors.includes(board.formFactor)) {
      issues.push(issue("case_form_factor", "error", "case", { boardForm: board.formFactor, caseForms: pcCase.formFactors.join(" / ") }));
    }
  }

  if (gpu && pcCase) {
    if (gpu.lengthMm > pcCase.maxGpuLengthMm) {
      issues.push(issue("gpu_clearance", "error", "case", { gpuLength: gpu.lengthMm, caseLength: pcCase.maxGpuLengthMm }));
    } else if (pcCase.maxGpuLengthMm - gpu.lengthMm < 25) {
      issues.push(issue("gpu_clearance_tight", "warning", "case", { margin: pcCase.maxGpuLengthMm - gpu.lengthMm }));
    }
  }

  if (cooler && pcCase) {
    if (cooler.type === "air" && cooler.heightMm > pcCase.maxCoolerHeightMm) {
      issues.push(issue("cooler_clearance", "error", "case", { coolerHeight: cooler.heightMm, caseHeight: pcCase.maxCoolerHeightMm }));
    }
    if (cooler.type === "aio" && cooler.radiatorMm && cooler.radiatorMm > pcCase.maxRadiatorMm) {
      issues.push(issue("radiator_clearance", "error", "case", { radiator: cooler.radiatorMm, maxRadiator: pcCase.maxRadiatorMm }));
    }
  }

  if (cpu && cooler) {
    if (!cooler.sockets.includes(cpu.socket)) {
      issues.push(issue("cooler_socket", "error", "cooler", { socket: cpu.socket }));
    }
    if (cooler.tdpRating < cpu.tdp) {
      issues.push(issue("cooler_underrated", "error", "cooler", { rating: cooler.tdpRating, cpuTdp: cpu.tdp }));
    } else if (cooler.tdpRating < cpu.tdp * 1.15) {
      issues.push(issue("cooler_headroom_low", "warning", "cooler", { rating: cooler.tdpRating, cpuTdp: cpu.tdp }));
    }
  }

  const load = calculatePower(parts);
  const minimum = Math.ceil((load + 60) / 50) * 50;
  const ideal = recommendedPsu(parts);

  if (psu) {
    if (psu.wattage < minimum) {
      issues.push(issue("psu_underpowered", "error", "psu", { wattage: psu.wattage, minimum, load }));
    } else if (psu.wattage < ideal) {
      issues.push(issue("psu_headroom_low", "warning", "psu", { wattage: psu.wattage, recommended: ideal, load }));
    }
    if (gpu?.powerConnectors.includes("16-pin") && !psu.twelveVhpwr) {
      // A 12VHPWR/12V-2x6 card can use a qualified adapter, but the adapter is not
      // part of the catalogue data. Require two 8-pin feeds and surface the caveat.
      if (psu.pcie8Pin < 2) {
        issues.push(issue("psu_connector_missing", "error", "psu", { connector: "12VHPWR / 2× PCIe 8-pin" }));
      } else {
        issues.push(issue("psu_adapter_required", "warning", "psu", { connector: "12VHPWR / 12V-2x6" }));
      }
    }
    if(gpu?.powerConnectors.includes("3× 8-pin")&&psu.pcie8Pin<3)issues.push(issue("psu_connector_missing","error","psu",{connector:"3× PCIe 8-pin"}));
    if (gpu?.powerConnectors.includes("2× 8-pin") && psu.pcie8Pin < 2) {
      issues.push(issue("psu_connector_missing", "error", "psu", { connector: "2× PCIe 8-pin" }));
    }
    if (gpu?.powerConnectors.includes("1× 8-pin") && psu.pcie8Pin < 1) {
      issues.push(issue("psu_connector_missing", "error", "psu", { connector: "1× PCIe 8-pin" }));
    }
    if (psu.efficiency === "80+ White" || psu.efficiency === "Unknown") {
      issues.push(issue("psu_efficiency_low", "warning", "psu"));
    }
  }

  if (storage && board) {
    if (storage.kind === "nvme") {
      if (board.m2Slots < 1) {
        issues.push(issue("m2_missing", "error", "storage"));
      }
      if (storage.pcieGen === 4 && board.pcieVersion === "PCIe 3.0") {
        issues.push(issue("storage_speed_limited", "warning", "storage"));
      }
    }
    if (storage.kind !== "nvme" && board.sataPorts < 1) {
      issues.push(issue("sata_missing", "error", "storage"));
    }
    if (storage.kind === "hdd") {
      issues.push(issue("hdd_boot_warning", "warning", "storage"));
    }
  }

  if (gpu && board) {
    const gpuGen = Number(gpu.pcie.match(/\d/)?.[0] ?? 0);
    const boardGen = Number(board.pcieVersion.match(/\d/)?.[0] ?? 0);
    if (gpuGen > boardGen && gpuGen > 0 && boardGen > 0) {
      issues.push(issue("pcie_backward", "info", "gpu", { gpuPcie: gpu.pcie, boardPcie: board.pcieVersion }));
    }
  }

  if (pcCase && pcCase.includedFans === 0 && !fans) {
    issues.push(issue("no_case_fans", "warning", "case"));
  }
  if (cpu && gpu && pcCase && cpu.tdp + gpu.tdp > 320 && pcCase.includedFans + (fans?.count ?? 0) < 3) {
    issues.push(issue("airflow_low", "warning", "case", { totalFans: pcCase.includedFans + (fans?.count ?? 0) }));
  }

  if (monitor && gpu) {
    if (monitor.resolution.includes("3840") && gpu.vramGb < 12) {
      issues.push(issue("vram_4k", "warning", "gpu", { vram: gpu.vramGb }));
    }
    if (monitor.resolution.includes("2560") && gpu.vramGb < 8) {
      issues.push(issue("vram_1440p", "warning", "gpu", { vram: gpu.vramGb }));
    }
  }

  if (cpu && !cpu.integratedGraphics && !parts.gpu) {
    issues.push(issue("no_display_output", "info", "gpu"));
  }

  const errors = issues.filter((item) => item.severity === "error").length;
  const warnings = issues.filter((item) => item.severity === "warning").length;
  const status: CompatibilityResult["status"] =
    errors > 0 ? "incompatible" : missing.length > 0 ? "insufficient" : warnings > 0 ? "warnings" : "compatible";

  const score = Math.max(0, Math.min(100, Math.round(100 - errors * 30 - warnings * 6 - missing.length * 5)));

  return { status, score, issues };
}

/**
 * Return options that do not introduce a new blocking error.
 *
 * A build can already contain an unrelated error (for example an under-rated
 * cooler). Comparing against the errors that exist without this category keeps
 * that pre-existing mistake from hiding every replacement option. Candidate
 * issues are identified by their stable issue id.
 */
export function getCompatibleOptions(category: CategoryId, products: Product[], parts: Parts): Product[] {
  const baselineParts: Parts = { ...parts };
  delete baselineParts[category];
  const baselineErrors = new Set(
    analyzeCompatibility(baselineParts).issues
      .filter((item) => item.severity === "error")
      .map((item) => item.id),
  );
  return products.filter((product) => {
    const next: Parts = { ...parts, [category]: product };
    const result = analyzeCompatibility(next);
    return !result.issues.some((item) => item.severity === "error" && !baselineErrors.has(item.id));
  });
}