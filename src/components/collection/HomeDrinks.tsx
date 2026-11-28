"use client";

import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import { TLink } from "@/components/ui/TransitionLink";
import { DrinkTile } from "./DrinkTile";

/** Home-page teaser: all five drinks as tiles that open their own pages. */
export function HomeDrinks() {
  return (
    <section aria-labelledby="home-drinks-title" className="relative bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12 xl:px-16 3xl:px-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-ember">
                The Collection
              </p>
            </Reveal>
            <span id="home-drinks-title">
              <RevealHeading lines={["FIND YOUR", "FLAVOUR"]} className="font-display t-section" />
            </span>
          </div>
          <Reveal delay={0.15} className="flex max-w-sm flex-col gap-6 lg:items-end lg:pb-3 lg:text-right">
            <p className="t-lead text-pretty text-smoke">
              Five drinks, five personalities. Tap any cup to see what&apos;s inside.
            </p>
            <TLink
              href="/drinks"
              className="group inline-flex h-12 w-fit items-center gap-2 rounded-full bg-char px-6 text-sm font-semibold text-cream transition-colors hover:bg-ember"
            >
              View all drinks
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </TLink>
          </Reveal>
        </div>

        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
          {PRODUCTS.map((p, i) => (
            <li key={p.id} className="w-[72vw] max-w-[20rem] shrink-0 snap-center sm:w-[44vw] lg:w-auto lg:max-w-none">
              <Reveal delay={i * 0.08} tilt>
                <DrinkTile product={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
