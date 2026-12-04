import type { Metadata } from "next";
import { EstimatorWorkspace } from "@/components/estimator/workspace";
export const metadata: Metadata = { title: "Estimateur de PC", description: "Estimez la valeur de votre PC existant au Maroc avec un modèle transparent basé sur l'âge et l'état. Estimation de démonstration, pas une offre de rachat." };
export default function EstimatorPage() { return <EstimatorWorkspace />; }
