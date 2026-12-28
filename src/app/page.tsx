import type { Metadata } from "next";
import { HomeHero } from "@/components/home/hero";

export const metadata: Metadata = {
  title: "PC builder Morocco | Compare parts and plan a PC in MAD",
  description: "Choose a budget, check compatibility and compare Moroccan shops. Preview a gaming, programming or study PC in 3D.",
  alternates: {canonical:"/"}
};
export default function HomePage(){return <HomeHero/>}
