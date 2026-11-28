"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { sizeOf } from "@/lib/imageSizes";
import { F_PATH, S_PATH } from "./Logo";

const KEY = "fs-intro-seen";
const MIN_MS = 2800;
const MAX_MS = 10000;

/** Every cup and ingredient the hero uses, with the same props the hero renders them with (so the cached files are reused). */
const CUPS = PRODUCTS.map((p) => p.image);
const INGREDIENTS = Array.from(new Set(PRODUCTS.flatMap((p) => p.ingredients.map((i) => i.src))));
const TOTAL = CUPS.length + INGREDIENTS.length;
const EASE = [0.22, 1, 0.36, 1] as const;

/** Minimal cinematic intro: monogram draws in, wordmark reveals, curtain lifts. Plays once per tab: when the site is opened in a new tab, not on refresh. */
export function Intro() {
  const [show, setShow] = useState(false);
  const [minDone, setMinDone] = useState(false);
  const [loaded, setLoaded] = useState(0);
  const done = () => setLoaded((n) => n + 1);

  useEffect(() => {
    if (show && minDone && loaded >= TOTAL) setShow(false);
  }, [show, minDone, loaded]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(KEY);
      sessionStorage.setItem(KEY, "1");
    } catch {}
    if (reduce || seen) return;
    setShow(true);
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => setMinDone(true), MIN_MS);
    const cap = window.setTimeout(() => setLoaded(TOTAL), MAX_MS);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(cap);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={() => { document.documentElement.style.overflow = ""; }}>
      {show && (
        <motion.div
          key="intro"
          aria-hidden
          className="fixed inset-0 z-[200] grid place-items-center bg-char text-cream"
          exit={{ y: "-100%", transition: { duration: 0.9, ease: EASE } }}
        >
          <div className="pointer-events-none fixed left-0 top-0 h-0 w-0 overflow-hidden opacity-0">
            {CUPS.map((src) => (
              <Image key={src} src={src} alt="" width={560} height={1000} priority sizes="(min-width: 1024px) 34vw, 60vw" onLoad={done} onError={done} />
            ))}
            {INGREDIENTS.map((src) => {
              const { w, h } = sizeOf(src);
              return (
                <Image key={src} src={src} alt="" width={w} height={h} loading="eager" sizes="(min-width: 1024px) 14vw, 24vw" onLoad={done} onError={done} />
              );
            })}
          </div>
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 100 100" className="h-20 w-20 sm:h-24 sm:w-24">
              <motion.path
                d={F_PATH}
                fill="none"
                stroke="#FFF5E9"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: "easeInOut", opacity: { duration: 0.01 } }}
              />
              <motion.path
                d={S_PATH}
                fill="none"
                stroke="#FF4A1C"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: "easeInOut", opacity: { duration: 0.01, delay: 0.5 } }}
              />
            </svg>

            <span className="mt-8 block overflow-hidden pb-1">
              <motion.span
                className="font-display block text-3xl tracking-[0.18em] sm:text-4xl"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
              >
                FIRESTRAW
              </motion.span>
            </span>

            <motion.span
              className="mt-3 text-[0.7rem] font-medium uppercase tracking-[0.4em] text-cream/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.7 }}
            >
              Ignite your taste
            </motion.span>

            <motion.span
              className="mt-10 block h-px w-24 origin-left bg-ember"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.2, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
