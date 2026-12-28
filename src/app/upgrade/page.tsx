import type { Metadata } from "next";
import { UpgradeWorkspace } from "@/components/upgrade/workspace";
export const metadata: Metadata = { title: "Conseil d'upgrade", description: "Analysez votre PC et obtenez un plan d'upgrade compatible selon votre budget et votre usage, avec des prix estimatifs de démonstration." };
export default function UpgradePage() { return <UpgradeWorkspace />; }
