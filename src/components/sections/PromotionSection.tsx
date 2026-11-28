"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { getProduct } from "@/data/products";
import { formatLKR } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { TLink } from "@/components/ui/TransitionLink";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";

const PROMO_ID = "mango-sunfire";

/** Seasonal promotion card — same reveal language as the rest of the site; the photo only drifts gently with scroll. */
export function PromotionSection() {
  const { addToCart } = useStore();
  const product = getProduct(PROMO_ID)!;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} aria-labelledby="promo-title" className="bg-cream px-3 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Reveal y={50} className="relative mx-auto max-w-[118rem] overflow-hidden rounded-[2rem] bg-[#FFBE3B] text-[#341703] lg:rounded-[2.75rem]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:p-16 xl:p-24">
            <Reveal delay={0.1} y={16}>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#341703] px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-[#FFBE3B]">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inset-0 animate-ping rounded-full bg-ember opacity-75" />
                  <span className="relative h-2 w-2 rounded-full bg-ember" />
                </span>
                Seasonal Special
              </span>
            </Reveal>
            <span id="promo-title">
              <RevealHeading lines={["SUMMER", "IN A CUP."]} className="font-display t-section mt-7 uppercase" />
            </span>
            <Reveal delay={0.2}>
              <p className="t-lead mt-6 max-w-md text-pretty opacity-85">
                Our {product.name} is back for the season — mango, passion fruit, kiwi and citrus over ice. Grab it while the sun is
                out.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => addToCart(product.id)}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-[#341703] pl-7 pr-2 text-base font-semibold text-[#FFF6E0] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Order Now · {formatLKR(product.price)}
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ember text-cream transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </span>
              </button>
              <TLink
                href={`/drinks/${product.id}`}
                className="inline-flex h-14 items-center px-2 text-base font-semibold underline decoration-2 underline-offset-[6px] transition-opacity hover:opacity-70"
              >
                See what&apos;s inside
              </TLink>
            </Reveal>
          </div>
          <div className="relative min-h-[22rem] overflow-hidden sm:min-h-[28rem] lg:min-h-[40rem]">
            <motion.div className="absolute inset-x-0 inset-y-[-8%]" style={{ y: imgY }}>
            <Image
              src="/images/lifestyle/promo.webp"
              alt="A layered tropical fruit drink surrounded by mango, passion fruit, coconut and lime on a sunny terrace"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              loading="eager"
              className="object-cover object-[45%_center]"
            />
            </motion.div>
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-b from-[#FFBE3B] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#FFBE3B] lg:via-[#FFBE3B]/10"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
