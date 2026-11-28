import type { Metadata } from "next";
import { AboutHero, AboutValues, LineupBand } from "@/components/sections/AboutSections";
import { BrandStory } from "@/components/sections/BrandStory";
import { FeaturedExperience, Marquee } from "@/components/sections/FeaturedExperience";

export const metadata: Metadata = {
  title: "About Us — Our Story",
  description: "FIRESTRAW is a bold beverage brand from Colombo crafting vivid, ingredient-led iced drinks made fresh to order.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Marquee tone="ember" />
      <BrandStory />
      <AboutValues />
      <FeaturedExperience />
      <LineupBand />
    </>
  );
}
