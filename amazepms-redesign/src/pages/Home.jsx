import { Hero } from "../components/Hero";
import { BentoFeatures } from "../components/BentoFeatures";
import { RoiCalculator } from "../components/RoiCalculator";
import { PricingSection } from "../components/PricingSection";
import { CtaBanner } from "../components/CtaBanner";

export function Home() {
  return (
    <div>
      <Hero />
      <BentoFeatures />
      <RoiCalculator />
      <PricingSection />
      <CtaBanner />
    </div>
  );
}