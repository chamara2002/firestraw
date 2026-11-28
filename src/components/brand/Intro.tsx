"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { F_PATH, S_PATH } from "./Logo";

const KEY = "fs-intro-seen";
const EASE = [0.22, 1, 0.36, 1] as const;

/** Minimal cinematic intro: monogram draws in, wordmark reveals, curtain lifts. Plays once per tab: when the site is opened in a new tab, not on refresh. */
export function Intro() {
  const [show, setShow] = useState(false);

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
    const t = window.setTimeout(() => setShow(false), 2800);
    return () => {
      window.clearTimeout(t);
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
