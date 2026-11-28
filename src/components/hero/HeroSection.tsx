"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductViewer } from "./ProductViewer";
import { HeroBuy, HeroStory, HeroTitle } from "./ProductInformation";
import { FlavourSelector } from "./FlavourSelector";

const INTERVAL = 3500;
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * HeroSection / ProductShowcase — a framed "poster" stage:
 * rounded flavour panel, giant headline with the cup rising in front of it,
 * story on the left, price + actions on the right, flavour pills below.
 */
export function HeroSection() {
  const { activeIndex, setActiveIndex, activeProduct: product } = useStore();
  const reduce = useReducedMotion();
  const [direction, setDirection] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const [docVisible, setDocVisible] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const t = product.theme;

  const go = useCallback(
    (i: number, dir?: number) => {
      setDirection(dir ?? (i >= activeIndex ? 1 : -1));
      setActiveIndex(i);
    },
    [activeIndex, setActiveIndex],
  );

  const userGo = useCallback(
    (i: number, dir?: number) => {
      setPlaying(false);
      go(i, dir);
    },
    [go],
  );

  const next = () => userGo(activeIndex + 1, 1);
  const prev = () => userGo(activeIndex - 1, -1);

  useEffect(() => {
    if (reduce) setPlaying(false);
  }, [reduce]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting && e.intersectionRatio > 0.35), {
      threshold: [0, 0.35, 0.6],
    });
    io.observe(el);
    const onVis = () => setDocVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const running = playing && inView && docVisible;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => go(activeIndex + 1, 1), INTERVAL);
    return () => window.clearTimeout(id);
  }, [running, activeIndex, go]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).closest("input,textarea")) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const touch = useRef<{ x: number; y: number } | null>(null);

  return (
    <section
      id="home"
      ref={ref}
      aria-roledescription="carousel"
      aria-label="FIRESTRAW signature drinks"
      onKeyDown={onKeyDown}
      className="bg-cream p-1.5 sm:p-2"
    >
      <motion.div
        className="grain relative isolate overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]"
        initial={false}
        animate={{ backgroundColor: t.bg, color: t.ink }}
        transition={{ duration: 0.9, ease }}
      >
        {/* depth: soft vignette + floor glow */}
        <motion.div
          aria-hidden
          className="absolute inset-0 -z-10"
          initial={false}
          animate={{
            background: `radial-gradient(70% 55% at 50% 62%, ${t.glow}aa 0%, transparent 70%), radial-gradient(140% 100% at 50% 40%, transparent 45%, ${t.deep}70 100%)`,
          }}
          transition={{ duration: 0.9 }}
        />
        {/* oversized FS monogram texture, bottom-right */}
        <svg aria-hidden viewBox="0 0 100 100" className="pointer-events-none absolute -bottom-[22%] -right-[12%] -z-10 hidden h-[75%] opacity-[.045] lg:block">
          <g fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 76V32c0-4 2-6 6-6h15M23 51h15" />
            <path d="M78 33c-3-6-23-7-23 5s23 9 23 22c0 15-24 16-29 7" />
          </g>
        </svg>

        <div className="mx-auto flex min-h-[calc(100svh-0.75rem)] max-w-[110rem] flex-col px-4 pb-4 pt-24 sm:min-h-[calc(100svh-1rem)] sm:px-8 sm:pb-6 lg:px-12 lg:pt-[5.5rem] xl:px-16">
          <div className="grid flex-1 grid-cols-1 items-end gap-x-10 md:grid-cols-2 xl:grid-cols-[1fr_auto_1fr] xl:grid-rows-[auto_1fr]">
            {/* Headline */}
            <div className="relative z-0 order-1 md:col-span-2 xl:col-span-3 xl:row-start-1">
              <HeroTitle product={product} />
            </div>

            {/* Stage — rises in front of the headline */}
            <div
              className="relative z-10 order-2 -mx-4 -mt-[11vw] flex justify-center sm:mx-0 sm:-mt-[8vw] md:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-start-2 xl:-mt-[min(7.2vw,13svh)] xl:self-start"
              onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
              onTouchEnd={(e) => {
                if (!touch.current) return;
                const dx = e.changedTouches[0].clientX - touch.current.x;
                const dy = e.changedTouches[0].clientY - touch.current.y;
                touch.current = null;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) (dx < 0 ? next : prev)();
              }}
            >
              <ProductViewer
                product={product}
                direction={direction}
                minY={15}
                className="h-auto w-[min(100vw,52svh)] sm:w-[min(80vw,58svh)] lg:w-[min(60vw,62svh)] xl:w-[min(40vw,calc(100svh-21.5rem))] xl:max-w-[920px]"
              />
            </div>

            {/* Story (left) */}
            <div className="relative z-20 order-3 mt-2 md:col-start-1 md:self-start xl:row-start-2 xl:mt-0 xl:self-end xl:pb-8">
              <HeroStory product={product} />
            </div>

            {/* Price + actions (right) */}
            <div className="relative z-20 order-4 mt-8 md:col-start-2 md:mt-2 md:self-start md:justify-self-end xl:col-start-3 xl:row-start-2 xl:mt-0 xl:self-end xl:pb-8">
              <HeroBuy product={product} onInteract={() => setPlaying(false)} />
            </div>
          </div>

          {/* Flavour pills */}
          <div className="relative z-20 mt-8 border-t border-current/15 pt-4 xl:mt-0">
            <FlavourSelector
              active={activeIndex}
              product={product}
              playing={running}
              interval={INTERVAL}
              onSelect={(i) => userGo(i)}
              onPrev={prev}
              onNext={next}
              onTogglePlay={() => setPlaying((p) => !p)}
            />
          </div>
        </div>
      </motion.div>
      <p className="sr-only" aria-live="polite">
        Now showing {product.name}, {PRODUCTS.indexOf(product) + 1} of {PRODUCTS.length}
      </p>
    </section>
  );
}
