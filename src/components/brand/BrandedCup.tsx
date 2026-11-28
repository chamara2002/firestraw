"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { CupBadge } from "./Logo";

type Props = {
  product: Product;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** show the ground shadow under the cup */
  shadow?: boolean;
  /** a light streak that sweeps across the plastic every few seconds */
  shine?: boolean;
};

/**
 * A FIRESTRAW cup: the transparent product render, the round FIRESTRAW
 * sticker wrapped onto the cup body, and the cup's own highlights and
 * condensation screened back over the sticker so it sits *on* the plastic.
 * The wrapper keeps the render's 560:1000 ratio.
 */
export function BrandedCup({ product, priority, sizes = "(min-width: 1024px) 40vw, 70vw", className = "", shadow = true, shine = false }: Props) {
  const badgeMask = `radial-gradient(circle at 50% ${product.labelTop}%, #000 12.4%, transparent 13.6%)`;
  return (
    <div className={`relative aspect-[560/1000] ${className}`}>
      {shadow && (
        <div
          aria-hidden
          className="absolute bottom-[-1.5%] left-1/2 h-[5%] w-[78%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-[14px]"
        />
      )}
      <Image
        src={product.image}
        alt={`${product.name} — FIRESTRAW iced drink in a branded clear cup`}
        fill
        priority={priority}
        sizes={sizes}
        className="select-none object-contain"
        draggable={false}
      />
      {/* Sticker wrapped on the cylinder: slight horizontal squash + edge shading */}
      <div
        aria-hidden
        className="absolute left-1/2 w-[27%]"
        style={{ top: `${product.labelTop}%`, transform: "translate(-50%, -50%) perspective(400px) rotateX(-6deg) scaleX(.93)" }}
      >
        <CupBadge className="h-auto w-full drop-shadow-[0_1px_1px_rgba(0,0,0,.25)]" />
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,.28) 0%, rgba(0,0,0,0) 22%, rgba(255,255,255,.18) 40%, rgba(255,255,255,0) 58%, rgba(0,0,0,0) 78%, rgba(0,0,0,.3) 100%)",
          }}
        />
      </div>
      {/* Condensation + plastic highlights over the sticker */}
      <Image
        src={product.image}
        alt=""
        aria-hidden
        fill
        sizes={sizes}
        className="pointer-events-none select-none object-contain opacity-60 mix-blend-screen"
        style={{ maskImage: badgeMask, WebkitMaskImage: badgeMask }}
        draggable={false}
      />
      {shine && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
          style={{
            maskImage: `url(${product.image})`,
            WebkitMaskImage: `url(${product.image})`,
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        >
          <motion.div
            className="absolute inset-y-[-10%] w-[45%]"
            style={{
              background: "linear-gradient(100deg, transparent 0%, rgba(255,255,255,.0) 20%, rgba(255,255,255,.55) 50%, rgba(255,255,255,0) 80%, transparent 100%)",
              skewX: -14,
            }}
            initial={{ left: "-60%" }}
            animate={{ left: ["-60%", "130%"] }}
            transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 3.4, ease: [0.45, 0, 0.25, 1], delay: 1.2 }}
          />
        </div>
      )}
    </div>
  );
}
