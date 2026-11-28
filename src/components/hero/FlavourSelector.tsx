"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";

type Props = {
  active: number;
  product: Product;
  playing: boolean;
  interval: number;
  onSelect: (i: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
};

/** Pill tabs with a mini cup, a sliding highlight and an autoplay progress line. */
export function FlavourSelector({ active, product, playing, interval, onSelect, onPrev, onNext, onTogglePlay }: Props) {
  const t = product.theme;
  const round =
    "grid h-11 w-11 shrink-0 place-items-center rounded-full border-[1.5px] border-current/25 transition-colors hover:border-current hover:bg-current/10";

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <button type="button" onClick={onPrev} aria-label="Previous flavour" className={`${round} hidden sm:grid`}>
        <ArrowLeft className="h-4 w-4" aria-hidden />
      </button>

      <div
        role="group"
        aria-label="Choose a flavour"
        className="no-scrollbar -my-1 flex min-w-0 flex-1 snap-x gap-2 overflow-x-auto py-1 xl:justify-center"
      >
        {PRODUCTS.map((p, i) => {
          const isActive = i === active;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(i)}
              aria-pressed={isActive}
              aria-label={p.name}
              className={`group relative flex h-12 shrink-0 snap-center items-center gap-2.5 overflow-hidden rounded-full py-1 pl-1 pr-4 text-[0.8rem] font-semibold transition-colors ${
                isActive ? "" : "border-[1.5px] border-current/20 hover:bg-current/10"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="hero-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: t.ink }}
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span
                className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full"
                style={{ background: `radial-gradient(circle at 40% 30%, ${p.theme.glow}, ${p.theme.bg} 70%)` }}
              >
                <Image
                  src={p.image}
                  alt=""
                  width={560}
                  height={1000}
                  sizes="48px"
                  className="absolute left-1/2 top-[8%] w-[74%] max-w-none -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-0.5"
                />
              </span>
              <span className="relative whitespace-nowrap" style={{ color: isActive ? t.bg : undefined }}>
                {p.name}
              </span>
              {isActive && (
                <span className="absolute inset-x-5 bottom-1 h-[2px] overflow-hidden rounded-full" style={{ backgroundColor: `${t.bg}33` }}>
                  <motion.span
                    key={`${active}-${playing}`}
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ backgroundColor: t.bg }}
                    initial={{ width: playing ? "0%" : "100%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: playing ? interval / 1000 : 0.3, ease: "linear" }}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <button type="button" onClick={onNext} aria-label="Next flavour" className={`${round} hidden sm:grid`}>
        <ArrowRight className="h-4 w-4" aria-hidden />
      </button>
      <button type="button" onClick={onTogglePlay} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className={`${round} hidden md:grid`}>
        {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4 translate-x-[1px]" aria-hidden />}
      </button>
    </div>
  );
}
