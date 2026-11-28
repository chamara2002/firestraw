import { HeroSection } from "@/components/hero/HeroSection";
import { HomeDrinks } from "@/components/collection/HomeDrinks";
import { FeaturedExperience, Marquee } from "@/components/sections/FeaturedExperience";
import { BrandStory } from "@/components/sections/BrandStory";
import { PromotionSection } from "@/components/sections/PromotionSection";
import { Newsletter } from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Marquee />
      <HomeDrinks />
      <FeaturedExperience />
      <BrandStory teaser />
      <PromotionSection />
      <Newsletter />
    </>
  );
}
