import type { Product } from "@/lib/types";

function baseSpecs(product: Product): Array<{ label: string; value: string }> {
  const s = product.specs;
  if (s.cpu) return [
    { label: "Socket", value: s.cpu.socket }, { label: "Cœurs / threads", value: s.cpu.cores + " / " + s.cpu.threads },
    { label: "Boost", value: s.cpu.boostClockGhz.toFixed(1) + " GHz" }, { label: "TDP", value: s.cpu.tdp + " W" },
    { label: "Mémoire", value: s.cpu.memorySupport.join(" / ") }, { label: "iGPU", value: s.cpu.integratedGraphics ? "Oui" : "Non" },
  ];
  if (s.gpu) return [
    { label: "VRAM", value: s.gpu.vramGb + " Go " + s.gpu.memoryType }, { label: "Longueur", value: s.gpu.lengthMm + " mm" },
    { label: "TDP", value: s.gpu.tdp + " W" }, { label: "Alim. min.", value: s.gpu.recommendedPsu + " W" },
    { label: "Connecteurs", value: s.gpu.powerConnectors }, { label: "PCIe", value: s.gpu.pcie },
  ];
  if (s.motherboard) return [
    { label: "Socket", value: s.motherboard.socket }, { label: "Chipset", value: s.motherboard.chipset },
    { label: "Format", value: s.motherboard.formFactor }, { label: "Mémoire", value: s.motherboard.memoryType + " · " + s.motherboard.memorySlots + " slots" },
    { label: "M.2", value: String(s.motherboard.m2Slots) }, { label: "PCIe", value: s.motherboard.pcieVersion },
  ];
  if (s.ram) return [
    { label: "Type", value: s.ram.type }, { label: "Capacité", value: s.ram.capacityGb + " Go" },
    { label: "Barrettes", value: String(s.ram.modules) }, { label: "Vitesse", value: s.ram.speedMts + " MT/s" },
    { label: "Latence", value: "CL" + s.ram.casLatency }, { label: "Hauteur", value: s.ram.heightMm + " mm" },
  ];
  if (s.storage) return [
    { label: "Type", value: s.storage.kind.toUpperCase() }, { label: "Capacité", value: s.storage.capacityGb >= 1000 ? (s.storage.capacityGb / 1000) + " To" : s.storage.capacityGb + " Go" },
    { label: "Interface", value: s.storage.interface }, { label: "Lecture", value: s.storage.readMbps + " Mo/s" },
    { label: "Écriture", value: s.storage.writeMbps + " Mo/s" }, { label: "DRAM", value: s.storage.dram ? "Oui" : "Non" },
  ];
  if (s.psu) return [
    { label: "Puissance", value: s.psu.wattage + " W" }, { label: "Rendement", value: s.psu.efficiency },
    { label: "Modulaire", value: s.psu.modular }, { label: "PCIe 8-pin", value: String(s.psu.pcie8Pin) },
    { label: "12VHPWR", value: s.psu.twelveVhpwr ? "Oui" : "Non" }, { label: "Longueur", value: s.psu.lengthMm + " mm" },
  ];
  if (s.case) return [
    { label: "Formats", value: s.case.formFactors.join(" / ") }, { label: "GPU max", value: s.case.maxGpuLengthMm + " mm" },
    { label: "Ventirad max", value: s.case.maxCoolerHeightMm + " mm" }, { label: "Ventilateurs", value: s.case.includedFans + " inclus" },
    { label: "Radiateur max", value: s.case.maxRadiatorMm + " mm" }, { label: "Emplacements", value: String(s.case.maxFans) },
  ];
  if (s.cooler) return [
    { label: "Type", value: s.cooler.type === "aio" ? "AIO" : "Air" }, { label: "Hauteur", value: s.cooler.heightMm + " mm" },
    { label: "Radiateur", value: s.cooler.radiatorMm ? s.cooler.radiatorMm + " mm" : "—" }, { label: "Capacité", value: s.cooler.tdpRating + " W" },
    { label: "Sockets", value: String(s.cooler.sockets.length) }, { label: "Fixation", value: s.cooler.sockets.slice(0, 3).join(", ") },
  ];
  if (s.fans) return [
    { label: "Taille", value: s.fans.sizeMm + " mm" }, { label: "Quantité", value: String(s.fans.count) }, { label: "Débit", value: s.fans.airflowCfm + " CFM" },
  ];
  if (s.monitor) return [
    { label: "Taille", value: s.monitor.sizeInch + " pouces" }, { label: "Résolution", value: s.monitor.resolution },
    { label: "Rafraîchissement", value: s.monitor.refreshHz + " Hz" }, { label: "Dalle", value: s.monitor.panel },
    { label: "Réponse", value: s.monitor.responseMs + " ms" },
  ];
  const p = s.keyboard ?? s.mouse ?? s.networking;
  if (p) {
    const rows = [{ label: "Connexion", value: p.connection }];
    if (p.layout) rows.push({ label: "Layout", value: p.layout });
    if (p.switches) rows.push({ label: "Switches", value: p.switches });
    if (p.dpi) rows.push({ label: "DPI", value: String(p.dpi) });
    if (p.wifiStandard) rows.push({ label: "Wi-Fi", value: p.wifiStandard });
    if (p.speedMbps) rows.push({ label: "Débit", value: p.speedMbps + " Mbps" });
    return rows;
  }
  return [];
}

const translated:Record<string,string[]>={"Cœurs / threads":["Cores / threads","الأنوية والمسارات"],"Mémoire":["Memory","الذاكرة"],"Longueur":["Length","الطول"],"Alim. min.":["Min. power supply","الحد الأدنى للطاقة"],"Connecteurs":["Connectors","الموصلات"],"Capacité":["Capacity","السعة"],"Barrettes":["Sticks","عدد الشرائح"],"Vitesse":["Speed","السرعة"],"Latence":["Latency","التأخير"],"Hauteur":["Height","الارتفاع"],"Lecture":["Read","القراءة"],"Écriture":["Write","الكتابة"],"Puissance":["Power","الطاقة"],"Rendement":["Efficiency","الكفاءة"],"Modulaire":["Modular","كابلات قابلة للفصل"],"Ventirad max":["Cooler limit","حد المبرد"],"Ventilateurs":["Fans","المراوح"],"Radiateur max":["Radiator limit","حد الردياتير"],"Emplacements":["Slots","المنافذ"],"Radiateur":["Radiator","الردياتير"],"Fixation":["Mount","التركيب"],"Rafraîchissement":["Refresh rate","التردد"],"Dalle":["Panel","اللوحة"],"Réponse":["Response","الاستجابة"],"Connexion":["Connection","التوصيل"],"Débit":["Speed","السرعة"],"Taille":["Size","الحجم"],"Résolution":["Resolution","الدقة"],"Quantité":["Quantity","العدد"],"Diamètre":["Diameter","القطر"],"Bruit":["Noise","الضجيج"],"Socket":["Socket","المقبس"],"Type":["Type","النوع"],"Format":["Form factor","الحجم"]};
export function keySpecs(product:Product,locale="fr"){const specs=baseSpecs(product);return locale==="fr"?specs:specs.map(({label,value})=>({label:translated[label]?.[locale==="ar"?1:0]??label,value:value.replace(" pouces",locale==="ar"?" بوصة":" inches").replace(" Go"," GB").replace(" To"," TB").replace(" Mo/s"," MB/s").replace("Oui",locale==="ar"?"نعم":"Yes").replace(/^Non$/,locale==="ar"?"لا":"No").replace(" inclus",locale==="ar"?" مرفق":" included")}))}
