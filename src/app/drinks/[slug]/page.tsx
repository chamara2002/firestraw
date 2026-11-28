import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND, PRODUCTS, getProduct } from "@/data/products";
import { ProductPage } from "@/components/product/ProductPage";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.kicker}`,
    description: `${p.description} From LKR ${p.price.toLocaleString("en-LK")}.`,
    alternates: { canonical: `/drinks/${p.id}` },
    openGraph: { title: `${p.name} | FIRESTRAW`, description: p.tagline, url: `/drinks/${p.id}` },
  };
}

export default async function DrinkPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.longDescription,
    image: `${BRAND.url}${product.image}`,
    brand: { "@type": "Brand", name: "FIRESTRAW" },
    offers: { "@type": "Offer", priceCurrency: "LKR", price: product.price, availability: "https://schema.org/InStock" },
  };

  return (
    <>
      <ProductPage product={product} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
