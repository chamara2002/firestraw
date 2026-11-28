"use client";

import { motion } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { BrandedCup } from "@/components/brand/BrandedCup";
import { TLink } from "@/components/ui/TransitionLink";

/** A fanned line-up of FIRESTRAW cups on an ember half-disc. */
export function CupFan({ ids, className = "" }: { ids?: string[]; className?: string }) {
  const list = ids ? PRODUCTS.filter((p) => ids.includes(p.id)) : PRODUCTS;
  const mid = (list.length - 1) / 2;
  return (
    <div className={`relative mx-auto flex w-full max-w-lg items-end justify-center lg:max-w-none ${className}`}>
      <motion.div
        aria-hidden
        className="absolute bottom-0 left-1/2 aspect-square w-[85%] -translate-x-1/2 translate-y-[38%] rounded-full bg-ember/90"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
      {list.map((p, i) => {
        const offset = i - mid;
        return (
          <motion.div
            key={p.id}
            className="relative -mx-[7%] h-[66%] first:ml-0 last:mr-0 sm:h-[74%]"
            style={{ zIndex: 10 - Math.abs(Math.round(offset)) }}
            initial={{ y: 140, opacity: 0, rotate: offset * 12 }}
            animate={{ y: Math.abs(offset) * 14, opacity: 1, rotate: offset * 7 }}
            transition={{ type: "spring", stiffness: 80, damping: 13, delay: 0.55 + Math.abs(offset) * 0.09 }}
            whileHover={{ y: Math.abs(offset) * 14 - 24, transition: { duration: 0.35 } }}
          >
            <motion.div
              className="h-full"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: 1.6 + i * 0.2 }}
            >
              <TLink href={`/drinks/${p.id}`} aria-label={p.name} className="block h-full">
                <BrandedCup product={p} className="h-full" sizes="(min-width: 1024px) 10vw, 22vw" priority />
              </TLink>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
