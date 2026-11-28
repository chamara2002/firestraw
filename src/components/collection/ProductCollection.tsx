"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, type Product } from "@/data/products";
import { formatLKR } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { BrandedCup } from "@/components/brand/BrandedCup";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import { TLink } from "@/components/ui/TransitionLink";

type CatId = (typeof CATEGORIES)[number]["id"];

export function ProductCollection({ withHeading = true }: { withHeading?: boolean }) {
  const [cat, setCat] = useState<CatId>("all");
  const list = useMemo(() => (cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.categories.includes(cat))), [cat]);

  return (
    <section
      id="drinks"
      aria-labelledby={withHeading ? "drinks-title" : undefined}
      aria-label={withHeading ? undefined : "Drinks collection"}
      className={`relative bg-cream ${withHeading ? "py-16 sm:py-20 lg:py-24" : "pb-16 pt-0 sm:pb-20 lg:pb-24"}`}
    >
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12 xl:px-16 3xl:px-20">
        {withHeading && (
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-ember">
                The Collection
              </p>
            </Reveal>
            <span id="drinks-title">
              <RevealHeading lines={["OUR SIGNATURE", "DRINKS"]} className="font-display t-section" />
            </span>
          </div>
          <Reveal delay={0.15} className="t-lead max-w-sm text-pretty text-smoke lg:pb-3">
            Five drinks, five personalities. Every one is built around real ingredients, poured over ice and made to order.
          </Reveal>
        </div>
        )}

        <CategoryFilter value={cat} onChange={setCat} />

        <motion.ul layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 3xl:grid-cols-5" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 80, rotateX: 24, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
                transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1100, transformOrigin: "50% 100%" }}
              >
                <ProductCard product={p} />
              </motion.li>
            ))}
            {list.length === PRODUCTS.length && (
              <motion.li
                key="lineup"
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="hidden sm:block 3xl:hidden"
              >
                <LineupTile />
              </motion.li>
            )}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

function LineupTile() {
  const { addLineup } = useStore();
  const total = PRODUCTS.reduce((n, p) => n + p.price, 0);
  return (
    <div className="grain relative flex h-full min-h-[28rem] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-char p-7 text-cream sm:p-8">
      <div aria-hidden className="absolute -right-10 bottom-28 flex -space-x-[4.5rem] opacity-95">
        {PRODUCTS.map((p, i) => (
          <div key={p.id} className="relative h-44 w-[6.2rem] lg:h-52 lg:w-[7.3rem]" style={{ transform: `translateY(${[18, 0, 12, -6, 8][i]}px) rotate(${[-8, -3, 2, 6, 10][i]}deg)` }}>
            <Image src={p.image} alt="" fill sizes="120px" className="object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,.5)]" />
          </div>
        ))}
      </div>
      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ember">The Lineup</p>
        <h3 className="font-display t-block mt-4 uppercase">
          Can&apos;t pick
          <br />
          just one?
        </h3>
        <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-cream/65">Bring all five home and find your favourite.</p>
      </div>
      <button
        type="button"
        onClick={addLineup}
        className="relative inline-flex h-12 w-fit items-center gap-2 rounded-full bg-ember px-6 text-sm font-semibold text-cream transition-transform duration-300 hover:-translate-y-0.5"
      >
        <Plus className="h-4 w-4" aria-hidden /> Add all five · {formatLKR(total)}
      </button>
    </div>
  );
}

function CategoryFilter({ value, onChange }: { value: CatId; onChange: (c: CatId) => void }) {
  return (
    <div className="no-scrollbar -mx-5 mb-8 mt-10 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:mb-10">
      <div role="group" aria-label="Filter drinks by category" className="inline-flex gap-1 rounded-full bg-ash/70 p-1.5">
        {CATEGORIES.map((c) => {
          const active = c.id === value;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(c.id)}
              className={`relative h-11 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-colors duration-300 ${
                active ? "text-cream" : "text-char/70 hover:text-char"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="cat-pill"
                  className="absolute inset-0 rounded-full bg-char"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{c.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const t = product.theme;
  const catLabel = CATEGORIES.find((c) => c.id === product.primaryCategory)?.label;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1px_0_rgba(23,16,13,.06)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:shadow-[0_30px_60px_-30px_rgba(23,16,13,.45)]">
      <TLink
        href={`/drinks/${product.id}`}
        aria-label={`View details for ${product.name}`}
        className="relative block aspect-[4/4.2] overflow-hidden"
        style={{ background: `radial-gradient(circle at 50% 38%, ${t.glow} 0%, ${t.bg} 55%, ${t.deep} 140%)` }}
      >
        <span
          aria-hidden
          className="font-display absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center text-[9rem] leading-none opacity-[.14] transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-[8%]"
          style={{ color: t.dark ? "#000" : t.deep }}
        >
          {product.word}
        </span>
        {/* ingredient accents */}
        <Image
          src={product.ingredients[0].src}
          alt=""
          width={200}
          height={200}
          sizes="90px"
          className="absolute left-[8%] top-[12%] h-auto w-[22%] -rotate-12 drop-shadow-[0_14px_14px_rgba(0,0,0,.25)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2 group-hover:-rotate-[20deg]"
        />
        <Image
          src={product.ingredients[2].src}
          alt=""
          width={200}
          height={200}
          sizes="90px"
          className="absolute bottom-[12%] right-[7%] h-auto w-[22%] rotate-12 drop-shadow-[0_14px_14px_rgba(0,0,0,.25)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-2 group-hover:rotate-[22deg]"
        />
        <span className="absolute inset-x-0 bottom-[4%] top-[8%] flex justify-center transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]">
          <BrandedCup product={product} className="h-full" sizes="(min-width: 1920px) 14vw, (min-width: 1024px) 24vw, (min-width: 640px) 36vw, 60vw" />
        </span>
        <span
          className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em]"
          style={{ backgroundColor: `${t.accent}`, color: t.onAccent }}
        >
          {catLabel}
        </span>
        {product.categories.includes("special") && (
          <span className="absolute right-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-char">
            Special
          </span>
        )}
      </TLink>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display t-card uppercase">{product.name}</h3>
        </div>
        <p className="mt-2 line-clamp-3 text-pretty text-[0.92rem] leading-relaxed text-smoke">{product.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <p className="font-display display-wide text-2xl tabular-nums tracking-tight">{formatLKR(product.price)}</p>
          <div className="flex gap-2">
            <TLink
              href={`/drinks/${product.id}`}
              className="inline-flex h-11 items-center gap-1 rounded-full border-[1.5px] border-char/15 px-4 text-sm font-semibold transition-colors hover:border-char"
            >
              Details <ArrowUpRight className="h-4 w-4" aria-hidden />
            </TLink>
            <button
              type="button"
              onClick={() => addToCart(product.id)}
              aria-label={`Add ${product.name} to cart`}
              className="grid h-11 w-11 place-items-center rounded-full bg-char text-cream transition-all duration-300 hover:rotate-90 hover:bg-ember"
            >
              <Plus className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
