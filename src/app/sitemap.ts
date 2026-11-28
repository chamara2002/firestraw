import type { MetadataRoute } from "next";
import { BRAND, PRODUCTS } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/drinks", "/about", "/contact"].map((p) => ({
    url: `${BRAND.url}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const drinks = PRODUCTS.map((p) => ({
    url: `${BRAND.url}/drinks/${p.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...drinks];
}
