import { Box, CircuitBoard, Cpu, Fan, HardDrive, Keyboard, MemoryStick, Monitor, MonitorPlay, Mouse, Power, Wifi } from "lucide-react";
import type { CategoryId } from "@/lib/types";

const icons = {
  cpu: Cpu, gpu: MonitorPlay, motherboard: CircuitBoard, ram: MemoryStick, storage: HardDrive,
  cooler: Fan, psu: Power, case: Box, fans: Fan, monitor: Monitor, keyboard: Keyboard,
  mouse: Mouse, networking: Wifi,
} as const;

export function CategoryIcon({ category, className }: { category: CategoryId; className?: string }) {
  const Icon = icons[category] ?? Box;
  return <Icon className={className} aria-hidden="true" />;
}
