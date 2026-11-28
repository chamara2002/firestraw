import type { Metadata } from "next";
import { DrinksHeader } from "@/components/collection/DrinksHeader";
import { ProductCollection } from "@/components/collection/ProductCollection";
import { Marquee } from "@/components/sections/FeaturedExperience";
import { PromotionSection } from "@/components/sections/PromotionSection";

export const metadata: Metadata = {
  title: "Our Drinks — Iced Coffee, Matcha & Smoothies",
  description:
    "Explore FIRESTRAW's five signature iced drinks: Matcha Ember, Caramel Flare, Strawberry Blaze, Mango Sunfire and Mocha Smolder. Prices in LKR.",
  alternates: { canonical: "/drinks" },
};

export default function DrinksPage() {
  return (
    <>
      <DrinksHeader />
      <ProductCollection withHeading={false} />
      <Marquee />
      <PromotionSection />
    </>
  );
}
