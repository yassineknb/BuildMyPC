import type {Metadata} from "next";
export const metadata:Metadata={alternates:{canonical:"/"}};
import { HomeHero } from "@/components/home/hero";
import { BudgetLauncher } from "@/components/home/budget-launcher";
import { GuidesTeaser } from "@/components/home/used-guides";
export default function HomePage(){
 return <><HomeHero/><BudgetLauncher/><GuidesTeaser/></>;
}
