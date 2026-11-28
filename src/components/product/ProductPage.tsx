"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { PRODUCTS, SIZES, type Product, type SizeId } from "@/data/products";
import { formatLKR } from "@/lib/format";
import { unitPrice, useStore } from "@/context/StoreContext";
import { ProductViewer } from "@/components/hero/ProductViewer";
import { BrandedCup } from "@/components/brand/BrandedCup";
import { DrinkTile } from "@/components/collection/DrinkTile";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import { TLink } from "@/components/ui/TransitionLink";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.45 + i * 0.07, ease },
});

export function ProductPage({ product }: { product: Product }) {
  const { addToCart, setCartOpen } = useStore();
  const [size, setSize] = useState<SizeId>("regular");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const t = product.theme;
  const index = PRODUCTS.findIndex((p) => p.id === product.id);
  const next = PRODUCTS[(index + 1) % PRODUCTS.length];
  const prev = PRODUCTS[(index - 1 + PRODUCTS.length) % PRODUCTS.length];
  const others = PRODUCTS.filter((p) => p.id !== product.id);
  const inside = Array.from(new Map(product.ingredients.map((i) => [i.src, i])).values());

  return (
    <>
      {/* ---------- Product hero ---------- */}
      <div className="bg-cream p-1.5 sm:p-2">
      <section className="grain relative isolate overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]" style={{ backgroundColor: t.bg, color: t.ink }}>
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{ background: `radial-gradient(120% 90% at 72% 45%, transparent 35%, ${t.deep}66 100%), linear-gradient(180deg, transparent 60%, ${t.deep}40 100%)` }}
        />

        <div className="mx-auto grid min-h-[calc(100svh-0.75rem)] max-w-[110rem] sm:min-h-[calc(100svh-1rem)] grid-cols-1 items-center gap-x-8 px-5 pb-14 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-12 lg:px-12 lg:pb-16 xl:px-16 3xl:px-20">
          <div className="relative z-10 order-1 self-end lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <motion.nav aria-label="Breadcrumb" {...fadeUp(0)} className="mb-6 text-xs font-semibold uppercase tracking-[0.22em]">
              <ol className="flex items-center gap-2">
                <li>
                  <TLink href="/drinks" className="inline-flex items-center gap-2 opacity-70 transition-opacity hover:opacity-100">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Our Drinks
                  </TLink>
                </li>
              </ol>
            </motion.nav>
            <motion.p {...fadeUp(1)} className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.28em] sm:text-xs">
              {product.kicker}
            </motion.p>
            <h1 className="font-display t-page uppercase">
              <span className="sr-only">{product.name}</span>
              {product.name
                .toUpperCase()
                .split(" ")
                .map((w, i) => (
                  <span key={w} aria-hidden className="block overflow-hidden pb-[0.04em]">
                    <motion.span className="block" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1, delay: 0.4 + i * 0.08, ease }}>
                      {w}
                    </motion.span>
                  </span>
                ))}
            </h1>
            <motion.p {...fadeUp(2)} className="mt-4 text-lg font-medium italic sm:text-xl lg:text-2xl">
              {product.tagline}
            </motion.p>
          </div>

          <motion.div
            className="relative order-2 -mx-5 my-4 flex justify-center sm:mx-0 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:my-0 lg:justify-end"
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.35, ease }}
          >
            <ProductViewer
              product={product}
              direction={1}
              className="h-auto w-[min(100%,52svh)] sm:w-[min(88%,58svh)] lg:w-[min(100%,calc((100svh-10rem)*.96))] lg:max-w-[900px]"
            />
          </motion.div>

          {/* Buy box */}
          <div className="relative z-10 order-3 self-start lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-8">
            <motion.p {...fadeUp(3)} className="max-w-md text-pretty text-[0.95rem] leading-relaxed opacity-85 sm:text-base">
              {product.description}
            </motion.p>

            <motion.fieldset {...fadeUp(4)} className="mt-7">
              <legend className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] opacity-70">Choose your size</legend>
              <div className="grid max-w-md grid-cols-2 gap-3">
                {SIZES.map((s) => {
                  const active = s.id === size;
                  return (
                    <label
                      key={s.id}
                      className="relative flex cursor-pointer items-center justify-between rounded-2xl border-[1.5px] px-4 py-3 transition-colors"
                      style={{
                        borderColor: active ? t.ink : `${t.ink}33`,
                        backgroundColor: active ? `${t.glow}${t.dark ? "40" : "99"}` : "transparent",
                      }}
                    >
                      <input type="radio" name="size" value={s.id} checked={active} onChange={() => setSize(s.id)} className="sr-only" />
                      <span>
                        <span className="block font-semibold">{s.label}</span>
                        <span className="text-xs opacity-70">{s.volume}</span>
                      </span>
                      <span className="text-sm font-semibold tabular-nums">{s.extra ? `+${formatLKR(s.extra)}` : "Included"}</span>
                    </label>
                  );
                })}
              </div>
            </motion.fieldset>

            <motion.div {...fadeUp(5)} className="mt-6 flex max-w-md flex-wrap items-center gap-3">
              <div className="inline-flex h-14 items-center rounded-full border-[1.5px]" style={{ borderColor: `${t.ink}33` }} role="group" aria-label="Quantity">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-14 w-12 place-items-center rounded-full transition-opacity hover:opacity-70">
                  <Minus className="h-4 w-4" aria-hidden />
                </button>
                <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">
                  {qty}
                </span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid h-14 w-12 place-items-center rounded-full transition-opacity hover:opacity-70">
                  <Plus className="h-4 w-4" aria-hidden />
                </button>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  addToCart(product.id, size, qty);
                  setAdded(true);
                }}
                className="flex h-14 flex-1 basis-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-base font-semibold sm:basis-auto shadow-[0_14px_30px_-14px_rgba(0,0,0,.55)]"
                style={{ backgroundColor: t.accent, color: t.onAccent }}
              >
                {added ? <Check className="h-5 w-5" aria-hidden /> : <Plus className="h-5 w-5" aria-hidden />}
                {added ? "Add another" : "Add to Cart"} · {formatLKR(unitPrice(product.id, size) * qty)}
              </motion.button>
            </motion.div>
            {added && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setCartOpen(true)}
                className="mt-3 text-sm font-semibold underline underline-offset-4"
              >
                View bag &amp; checkout
              </motion.button>
            )}
          </div>
        </div>
      </section>
      </div>

      {/* ---------- Details ---------- */}
      <section aria-labelledby="inside-title" className="bg-cream py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[110rem] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12 xl:px-16 3xl:px-20">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-ember">
                The Details
              </p>
            </Reveal>
            <span id="inside-title">
              <RevealHeading lines={["WHAT'S", "INSIDE"]} className="font-display t-section" />
            </span>
            <Reveal delay={0.1}>
              <p className="t-lead mt-7 max-w-lg text-pretty text-char/75">{product.longDescription}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Flavour notes">
                {product.notes.map((n) => (
                  <li key={n} className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]" style={{ backgroundColor: t.accent, color: t.onAccent }}>
                    {n}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {product.details.map((d, i) => (
                <Reveal key={d.label} delay={0.08 * i} tilt>
                  <div className="h-full rounded-[1.5rem] bg-white p-6">
                    <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-smoke">{d.label}</dt>
                    <dd className="font-display mt-3 text-[1.55rem] uppercase leading-[0.95]">{d.value}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {inside.slice(0, 4).map((ing, i) => (
                <Reveal key={ing.src} delay={0.1 + i * 0.08} tilt scale={0.9}>
                  <figure
                    className="group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-[1.5rem] p-5"
                    style={{ background: `radial-gradient(circle at 50% 40%, ${t.glow}, ${t.bg} 75%)` }}
                  >
                    <Image
                      src={ing.src}
                      alt={ing.alt}
                      width={260}
                      height={260}
                      sizes="(min-width: 640px) 14vw, 40vw"
                      className="h-auto w-[72%] drop-shadow-[0_16px_18px_rgba(0,0,0,.25)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1 group-hover:rotate-6 group-hover:scale-105"
                    />
                    <figcaption className="absolute inset-x-3 bottom-3 text-center text-[0.62rem] font-bold uppercase leading-tight tracking-[0.14em]" style={{ color: t.ink }}>
                      {ing.alt}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- More drinks ---------- */}
      <section aria-labelledby="more-title" className="bg-cream pb-16 sm:pb-20 lg:pb-24">
        <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12 xl:px-16 3xl:px-20">
          <div className="flex items-end justify-between gap-6 border-t border-char/10 pt-12">
            <h2 id="more-title" className="font-display t-block uppercase">
              More to sip
            </h2>
            <TLink href="/drinks" className="group mb-2 inline-flex items-center gap-2 text-sm font-semibold">
              All drinks <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </TLink>
          </div>
          <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
            {others.map((p, i) => (
              <li key={p.id} className="w-[72vw] max-w-[20rem] shrink-0 snap-center sm:w-[44vw] lg:w-auto lg:max-w-none">
                <Reveal delay={i * 0.08} tilt>
                  <DrinkTile product={p} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Prev / Next ---------- */}
      <nav aria-label="Browse drinks" className="grid grid-cols-1 md:grid-cols-2">
        {[
          { p: prev, label: "Previous", align: "left" as const },
          { p: next, label: "Next up", align: "right" as const },
        ].map(({ p, label, align }) => (
          <TLink
            key={label}
            href={`/drinks/${p.id}`}
            className="group relative flex min-h-[18rem] items-end overflow-hidden p-8 sm:min-h-[22rem] sm:p-12"
            style={{ backgroundColor: p.theme.bg, color: p.theme.ink }}
          >
            <div
              aria-hidden
              className={`absolute bottom-[-25%] h-[115%] transition-transform duration-[1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-[8%] group-hover:rotate-0 ${
                align === "left" ? "right-[4%] rotate-6" : "right-[4%] -rotate-6"
              }`}
            >
              <BrandedCup product={p} className="h-full" shadow={false} sizes="20vw" />
            </div>
            <div className="relative">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] opacity-75">
                {align === "left" ? <ArrowLeft className="h-4 w-4" aria-hidden /> : null}
                {label}
                {align === "right" ? <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /> : null}
              </p>
              <p className="font-display t-block mt-3 max-w-[60%] uppercase">{p.name}</p>
            </div>
          </TLink>
        ))}
      </nav>
    </>
  );
}
