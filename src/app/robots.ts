import type { MetadataRoute } from "next";
import { BRAND } from "@/data/products";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/checkout", "/api/"] },
    sitemap: `${BRAND.url}/sitemap.xml`,
  };
}
