import type { Metadata } from "next";
import { PricesWorkspace } from "@/components/prices/workspace";
export const metadata: Metadata = { alternates:{canonical:"/prices"}, title: "Prix des composants PC au Maroc · Neuf et occasion", description: "Comparez les prix affichés par les vendeurs au Maroc et consultez les stocks relevés." };
export default function PricesPage() { return <PricesWorkspace />; }
