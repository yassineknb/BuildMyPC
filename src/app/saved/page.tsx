import type { Metadata } from "next";
import { SavedWorkspace } from "@/components/saved/workspace";

export const metadata: Metadata = { title: "Builds enregistrés", description: "Vos configurations PC sauvegardées localement : ouvrir, dupliquer, partager, exporter et comparer. Aucun compte requis." };

export default function SavedPage() {
  return <SavedWorkspace />;
}
