import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/onest";
import "./globals.css";
import { Providers } from "./providers";
import { ScrollDash } from "@/components/layout/ScrollDash";
import { BRAND } from "@/data/products";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.url),
  title: {
    default: "FIRESTRAW — Ignite Your Taste | Iced Coffee, Matcha & Smoothies in Colombo",
    template: "%s | FIRESTRAW",
  },
  description:
    "FIRESTRAW crafts bold, ingredient-led iced drinks in Colombo — Matcha Ember, Caramel Flare, Strawberry Blaze, Mango Sunfire and Mocha Smolder. Order online.",
  keywords: ["FIRESTRAW", "iced coffee Colombo", "matcha latte Sri Lanka", "smoothies Colombo", "bubble drinks", "beverage brand Sri Lanka"],
  applicationName: "FIRESTRAW",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: BRAND.url,
    siteName: "FIRESTRAW",
    title: "FIRESTRAW — Ignite Your Taste",
    description: "Bold iced coffee, matcha and fruit drinks, made fresh in Colombo.",
    locale: "en_LK",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "FIRESTRAW Matcha Ember iced drink with floating tea leaves" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FIRESTRAW — Ignite Your Taste",
    description: "Bold iced coffee, matcha and fruit drinks, made fresh in Colombo.",
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#A6C77A",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: BRAND.name,
  slogan: BRAND.tagline,
  url: BRAND.url,
  email: BRAND.contact.email,
  telephone: BRAND.contact.phone,
  address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
  sameAs: [BRAND.social.instagram, BRAND.social.facebook, BRAND.social.tiktok],
  currenciesAccepted: "LKR",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-char focus:px-5 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <ScrollDash />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
