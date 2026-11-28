"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { getProduct } from "@/data/products";
import { BrandedCup } from "@/components/brand/BrandedCup";
import { TLink } from "@/components/ui/TransitionLink";

export function NotFoundView() {
  const p = getProduct("mocha-smolder")!;
  return (
    <section className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-char text-cream">
      <p aria-hidden className="font-display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[46vw] leading-none text-cream/[.05]">
        404
      </p>
      <div className="relative mx-auto grid w-full max-w-[110rem] grid-cols-1 items-center gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-2 lg:px-12 xl:px-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ember">Error 404</p>
          <h1 className="font-display t-page mt-5 uppercase">
            This cup
            <br />
            is <span className="text-ember">empty.</span>
          </h1>
          <p className="t-lead mt-6 max-w-md text-cream/70">The page you&apos;re looking for has been sipped, spilled or never existed.</p>
          <TLink
            href="/"
            className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-ember px-7 text-base font-semibold text-cream transition-colors hover:bg-ember-deep"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden /> Back to home
          </TLink>
        </div>
        <motion.div
          className="mx-auto h-[50svh] max-h-[34rem]"
          animate={{ rotate: [8, 14, 8], y: [0, -14, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <BrandedCup product={p} className="h-full" sizes="30vw" />
        </motion.div>
      </div>
    </section>
  );
}
