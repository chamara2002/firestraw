import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/ContactHero";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with FIRESTRAW in Colombo — orders, events, catering and partnerships.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <div className="h-6 bg-cream lg:h-10" aria-hidden />
      <ContactSection />
    </>
  );
}
