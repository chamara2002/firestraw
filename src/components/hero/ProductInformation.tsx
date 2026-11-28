"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { formatLKR } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { usePageTransition } from "@/context/TransitionContext";

const ease = [0.22, 1, 0.36, 1] as const;

const word: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: (i: number) => ({ y: "0%", rotate: 0, transition: { duration: 0.9, delay: 0.05 + i * 0.08, ease } }),
  exit: { y: "-110%", transition: { duration: 0.42, ease: [0.55, 0, 0.75, 0.2] as const } },
};

const fade: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.3 + i * 0.07, ease } }),
  exit: { opacity: 0, y: -8, transition: { duration: 0.25 } },
};

/** Giant poster headline — the cup rises in front of it. */
export function HeroTitle({ product }: { product: Product }) {
  const words = product.name.toUpperCase().split(" ");
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={product.id} initial="hidden" animate="show" exit="exit" className="text-center">
        <motion.p
          variants={fade}
          custom={0}
          className="mb-2 inline-flex items-center rounded-full border-[1.5px] border-current/25 px-4 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.24em] sm:mb-3 sm:text-[0.7rem]"
        >
          {product.kicker}
        </motion.p>
        <h1 className="font-display text-[clamp(3.6rem,17vw,6rem)] uppercase leading-[0.82] sm:text-[min(14vw,9rem)] lg:whitespace-nowrap lg:text-[min(11.4vw,21svh)]">
          <span className="sr-only">{product.name}</span>
          {words.map((w, i) => (
            <span key={w + i} aria-hidden className="inline-block overflow-hidden px-[0.04em] pb-[0.06em] align-bottom">
              <motion.span variants={word} custom={i} className="inline-block origin-bottom-left">
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
      </motion.div>
    </AnimatePresence>
  );
}

/** Left column: tagline, description and flavour notes. */
export function HeroStory({ product }: { product: Product }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={product.id} initial="hidden" animate="show" exit="exit">
        <motion.p variants={fade} custom={1} className="font-display text-[1.9rem] uppercase leading-[0.95] lg:text-[2.2rem]">
          {product.tagline}
        </motion.p>
        <motion.p variants={fade} custom={2} className="mt-3 max-w-sm text-pretty text-[0.95rem] leading-relaxed opacity-80">
          {product.description}
        </motion.p>
        <motion.ul variants={fade} custom={3} className="mt-5 flex flex-wrap gap-2" aria-label="Flavour notes">
          {product.notes.map((n) => (
            <li key={n} className="rounded-full bg-current/10 px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.16em]">
              {n}
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </AnimatePresence>
  );
}

/** Right column: price and actions. */
export function HeroBuy({ product, onInteract }: { product: Product; onInteract: () => void }) {
  const { addToCart } = useStore();
  const { navigate } = usePageTransition();
  const t = product.theme;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={product.id} initial="hidden" animate="show" exit="exit" className="flex flex-col md:items-end">
        <motion.div variants={fade} custom={2} className="md:text-right">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.24em] opacity-60">Regular · 16 oz</p>
          <p className="font-display display-wide mt-1 text-[2.6rem] tabular-nums leading-none tracking-tight lg:text-[3.1rem]">
            {formatLKR(product.price)}
          </p>
        </motion.div>
        <motion.div variants={fade} custom={3} className="mt-5 flex flex-wrap gap-3 md:justify-end">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              onInteract();
              addToCart(product.id, "regular", 1);
            }}
            className="group inline-flex h-[3.25rem] items-center gap-2 rounded-full px-6 text-sm font-semibold shadow-[0_14px_30px_-14px_rgba(0,0,0,.55)] lg:text-base"
            style={{ backgroundColor: t.accent, color: t.onAccent }}
          >
            <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" aria-hidden />
            Add to Cart
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              onInteract();
              navigate(`/drinks/${product.id}`);
            }}
            aria-label={`Explore ${product.name}`}
            className="group grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full border-[1.5px] border-current/30 transition-colors hover:border-current"
          >
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" aria-hidden />
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
