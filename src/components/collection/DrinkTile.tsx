"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { formatLKR } from "@/lib/format";
import { BrandedCup } from "@/components/brand/BrandedCup";
import { TLink } from "@/components/ui/TransitionLink";

/** Compact, fully clickable drink tile that opens the drink's own page. */
export function DrinkTile({ product, className = "" }: { product: Product; className?: string }) {
  const t = product.theme;
  return (
    <TLink
      href={`/drinks/${product.id}`}
      aria-label={`${product.name}, ${formatLKR(product.price)}`}
      className={`group relative flex aspect-[3/4.3] flex-col overflow-hidden rounded-[1.75rem] p-5 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 ${className}`}
      style={{ background: `radial-gradient(circle at 50% 42%, ${t.glow} 0%, ${t.bg} 52%, ${t.deep} 150%)`, color: t.ink }}
    >
      <span
        aria-hidden
        className="font-display pointer-events-none absolute inset-x-0 top-[42%] -translate-y-1/2 whitespace-nowrap text-center text-[7.5rem] leading-none transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-[10%]"
        style={{ color: t.dark ? "#000" : t.deep, opacity: t.dark ? 0.4 : 0.16 }}
      >
        {product.word}
      </span>
      <Image
        src={product.ingredients[0].src}
        alt=""
        width={160}
        height={160}
        sizes="80px"
        className="pointer-events-none absolute left-[6%] top-[16%] h-auto w-[24%] -rotate-12 drop-shadow-[0_12px_12px_rgba(0,0,0,.25)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-3 group-hover:-rotate-[24deg]"
      />
      <Image
        src={product.ingredients[2].src}
        alt=""
        width={160}
        height={160}
        sizes="80px"
        className="pointer-events-none absolute bottom-[26%] right-[5%] h-auto w-[23%] rotate-12 drop-shadow-[0_12px_12px_rgba(0,0,0,.25)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-2 group-hover:rotate-[26deg]"
      />
      <span className="relative flex items-center justify-end">
        <span className="grid h-10 w-10 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45" style={{ backgroundColor: t.accent, color: t.onAccent }}>
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </span>
      <span className="relative mx-auto mt-1 flex min-h-0 flex-1 justify-center transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]">
        <BrandedCup product={product} className="h-full" sizes="(min-width: 1024px) 14vw, 45vw" />
      </span>
      <span className="relative mt-3 block">
        <span className="font-display t-card block uppercase">{product.name}</span>
        <span className="mt-1 block text-sm font-semibold tabular-nums opacity-80">{formatLKR(product.price)}</span>
      </span>
    </TLink>
  );
}
