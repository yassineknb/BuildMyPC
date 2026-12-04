import { HomeHero } from "@/components/home/hero";
import { BudgetLauncher } from "@/components/home/budget-launcher";
import { HomeModes } from "@/components/home/modes";
import { HomePresets } from "@/components/home/presets";
import { HomeCategories } from "@/components/home/categories";
import { PriceTrust } from "@/components/home/price-trust";
import { UsedTeaser, GuidesTeaser, FinalCta } from "@/components/home/used-guides";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <BudgetLauncher />
      <HomeModes />
      <HomePresets />
      <HomeCategories />
      <PriceTrust />
      <UsedTeaser />
      <GuidesTeaser />
      <FinalCta />
    </>
  );
}
