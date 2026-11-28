"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTime,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/data/products";
import { BrandedCup } from "@/components/brand/BrandedCup";
import { FloatingIngredients } from "./FloatingIngredients";

type Props = { product: Product; direction: number; className?: string; minY?: number };

const ease = [0.22, 1, 0.36, 1] as const;

/** Deterministic pseudo-random so server and client render the same sparkles. */
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Tiny glowing particles drifting up behind the cup. */
function Sparkles({ colour, reduce }: { colour: string; reduce: boolean }) {
  // client-only: avoids any server/client float differences
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (reduce || !mounted) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-[18%] bottom-[12%] top-[18%]">
      {Array.from({ length: 16 }).map((_, i) => {
        const size = 3 + rand(i, 1) * 7;
        return (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${rand(i, 2) * 100}%`,
              bottom: `${rand(i, 3) * 40}%`,
              width: size,
              height: size,
              backgroundColor: colour,
              boxShadow: `0 0 ${size * 2.5}px ${colour}`,
            }}
            animate={{ y: [0, -140 - rand(i, 4) * 160], x: [0, (rand(i, 5) - 0.5) * 60], opacity: [0, 0.9, 0], scale: [0.6, 1, 0.4] }}
            transition={{ duration: 4.5 + rand(i, 6) * 4, repeat: Infinity, delay: rand(i, 7) * 5, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}

/**
 * The hero stage: glowing disc, branded cup and two layers of floating
 * ingredients (behind + in front of the cup) with pointer parallax.
 * The cup floats, sways in 3D, tilts toward the pointer, catches a moving
 * shine, and its floor shadow breathes with the float.
 */
export function ProductViewer({ product, direction, className = "", minY = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 55, damping: 16, mass: 0.6 });
  const my = useSpring(rawY, { stiffness: 55, damping: 16, mass: 0.6 });

  // Continuous, time-driven motion (kept in sync between cup and shadow)
  const time = useTime();
  const floatY = useTransform(time, (t) => (reduce ? 0 : Math.sin(t / 850) * 18));
  const sway = useTransform(time, (t) => (reduce ? 0 : Math.sin(t / 1500) * 11));
  const roll = useTransform(time, (t) => (reduce ? 0 : Math.sin(t / 1900 + 1) * 2.6));
  const breathe = useTransform(time, (t) => (reduce ? 1 : 1 + Math.sin(t / 1200) * 0.012));
  const rotateY = useTransform([sway, mx] as MotionValue<number>[], ([s, x]: number[]) => s + x * 26);
  const rotateX = useTransform(my, (y) => -y * 14);
  const shadowScale = useTransform(floatY, (y) => 1 + y / 90);
  const shadowOpacity = useTransform(floatY, (y) => 0.42 + y / 100);

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rawX, rawY]);

  const t = product.theme;

  return (
    <div ref={ref} className={`relative aspect-[1/1.04] ${className}`}>
      {/* Spotlight disc — slow breathing pulse */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-[52%] aspect-square w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        animate={{
          background: `radial-gradient(circle at 42% 36%, ${t.glow} 0%, ${t.bg} 58%, ${t.deep} 120%)`,
          boxShadow: `inset 0 -30px 80px ${t.deep}55, 0 40px 120px ${t.deep}40`,
          scale: reduce ? 1 : [1, 1.035, 1],
        }}
        transition={{ duration: 0.9, ease, scale: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
      />
      {/* Orbit rings — one slowly rotating dashed ring */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-[52%] aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border"
        animate={{ borderColor: `${t.ink}22` }}
        transition={{ duration: 0.9 }}
      />
      <motion.div
        aria-hidden
        className="absolute left-[6%] top-[10%] aspect-square w-[88%] rounded-full border border-dashed"
        style={{ borderColor: `${t.ink}26` }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={reduce ? undefined : { duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <Sparkles colour={t.dark ? t.accent : "#ffffff"} reduce={reduce} />

      <FloatingIngredients product={product} mx={mx} my={my} layer="back" direction={direction} minY={minY} />

      {/* Floor shadow, synced with the float */}
      <motion.div
        aria-hidden
        className="absolute bottom-[2%] left-1/2 h-[4.5%] w-[36%] -translate-x-1/2 rounded-[50%] bg-black blur-[14px]"
        style={{ scaleX: shadowScale, opacity: shadowOpacity }}
      />

      {/* Cup */}
      <div className="absolute inset-x-0 bottom-[3%] top-[3%] flex justify-center" style={{ perspective: 1100 }}>
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={product.id}
            custom={direction}
            className="relative h-full"
            variants={{
              enter: (d: number) => ({ opacity: 0, x: `${d * 38}%`, y: "22%", rotate: d * 18, scale: 0.7, filter: "blur(10px)" }),
              center: {
                opacity: 1,
                x: "0%",
                y: "0%",
                rotate: 0,
                scale: 1,
                filter: "blur(0px)",
                transition: {
                  default: { type: "spring", stiffness: 95, damping: 13, mass: 0.9 },
                  opacity: { duration: 0.5 },
                  filter: { duration: 0.6 },
                },
              },
              exit: (d: number) => ({
                opacity: 0,
                x: `${d * -45}%`,
                y: "-14%",
                rotate: d * -22,
                scale: 0.65,
                filter: "blur(12px)",
                transition: { duration: 0.55, ease: [0.55, 0, 0.75, 0.2] },
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <motion.div className="h-full" style={{ y: floatY, rotateY, rotateX, rotate: roll, scale: breathe, transformStyle: "preserve-3d" }}>
              <BrandedCup product={product} priority shine={!reduce} shadow={false} className="h-full" sizes="(min-width: 1024px) 34vw, 60vw" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <FloatingIngredients product={product} mx={mx} my={my} layer="front" direction={direction} minY={minY} />
    </div>
  );
}
