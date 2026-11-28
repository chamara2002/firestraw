"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { PRODUCTS } from "@/data/products";
import { BrandedCup } from "@/components/brand/BrandedCup";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import { TLink } from "@/components/ui/TransitionLink";

export function AboutHero() {
  return (
    <PageHeader
      tone="dark"
      kicker="Our Story"
      lines={["BORN IN", "COLOMBO.", "BUILT ON", "FLAVOUR."]}
      accentLast
      intro="FIRESTRAW is a bold beverage brand obsessed with one thing: making every cold drink worth remembering."
      aside={
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none">
          <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
            <Image
              src="/images/lifestyle/barista.webp"
              alt="A FIRESTRAW barista building a fresh fruit drink at the counter"
              fill
              priority
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="object-cover object-[35%_center]"
            />
          </div>
          <div className="absolute -bottom-8 -left-6 w-[46%] overflow-hidden rounded-[1.5rem] border-[6px] border-char shadow-2xl sm:-left-10">
            <div className="relative aspect-square">
              <Image src="/images/lifestyle/cafe-table.webp" alt="The five FIRESTRAW drinks on a café table" fill sizes="20vw" className="object-cover" />
            </div>
          </div>
        </div>
      }
    />
  );
}

const VALUES = [
  { n: "01", title: "Flavour first", text: "We start with what tastes incredible, then work backwards. No filler, no shortcuts, no bland middle ground." },
  { n: "02", title: "Fresh, always", text: "Real fruit, ceremonial matcha, proper espresso. Every cup is built to order, never batched and left waiting." },
  { n: "03", title: "Made to share", text: "Bright colours, clear cups and big personality — drinks that look as good in your feed as they taste." },
  { n: "04", title: "Proudly local", text: "Born in Colombo and inspired by island sunshine, with a menu that keeps evolving with the seasons." },
];

export function AboutValues() {
  return (
    <section aria-labelledby="values-title" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12 xl:px-16 3xl:px-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-ember">
                What we stand for
              </p>
            </Reveal>
            <span id="values-title">
              <RevealHeading lines={["OUR", "PHILOSOPHY"]} className="font-display t-section" />
            </span>
          </div>
          <ol className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {VALUES.map((v, i) => (
              <motion.li
                key={v.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group border-t border-char/15 py-8"
              >
                <h3 className="font-display t-card uppercase transition-transform duration-500 group-hover:translate-x-2">{v.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-smoke">{v.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Horizontal parade of all five cups, scroll-linked, ending in a CTA. */
export function LineupBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  return (
    <section ref={ref} aria-labelledby="lineup-title" className="relative overflow-hidden bg-ember py-16 text-cream lg:py-24">
      <div className="mx-auto max-w-[110rem] px-5 text-center sm:px-8 lg:px-12">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em]">The lineup</p>
        </Reveal>
        <span id="lineup-title">
          <RevealHeading lines={["FIVE WAYS", "TO IGNITE."]} className="font-display t-section mx-auto mt-5" />
        </span>
      </div>
      <motion.ul style={{ x }} className="mx-auto mt-10 flex w-max items-end justify-center gap-2 px-6 sm:gap-6 lg:mt-14">
        {PRODUCTS.map((p, i) => (
          <li key={p.id}>
            <TLink href={`/drinks/${p.id}`} aria-label={p.name} className="group block">
              <span
                className="block h-[34vw] max-h-[24rem] min-h-[11rem] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-6"
                style={{ transform: `rotate(${[-6, -2, 0, 3, 7][i]}deg)` }}
              >
                <BrandedCup product={p} className="h-full" sizes="(min-width: 1024px) 14vw, 22vw" />
              </span>
              <span className="font-display mt-4 block text-center text-xl uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:text-2xl">
                {p.name.split(" ")[0]}
              </span>
            </TLink>
          </li>
        ))}
      </motion.ul>
      <Reveal className="mt-10 flex justify-center">
        <TLink
          href="/drinks"
          className="group inline-flex h-14 items-center gap-3 rounded-full bg-char pl-7 pr-2 text-base font-semibold text-cream transition-transform hover:-translate-y-0.5"
        >
          Explore all drinks
          <span className="grid h-10 w-10 place-items-center rounded-full bg-cream text-char transition-transform group-hover:translate-x-1">
            <ArrowRight className="h-5 w-5" aria-hidden />
          </span>
        </TLink>
      </Reveal>
    </section>
  );
}
