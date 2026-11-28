"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  kicker: string;
  lines: string[];
  intro?: ReactNode;
  tone?: "cream" | "dark";
  /** decorative visual on the right (desktop) / below (mobile) */
  aside?: ReactNode;
  children?: ReactNode;
  /** colour the last line ember */
  accentLast?: boolean;
  /** tighter header for utility pages (checkout) */
  compact?: boolean;
};

/** Big editorial header used at the top of every inner page. */
export function PageHeader({ kicker, lines, intro, tone = "cream", aside, children, accentLast, compact }: Props) {
  const dark = tone === "dark";
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const asideY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  return (
    <header ref={ref} className={`grain relative overflow-hidden ${dark ? "bg-char text-cream" : "bg-cream text-char"}`}>
      <div className={`mx-auto grid max-w-[110rem] grid-cols-1 items-end gap-10 px-5 ${compact ? "pb-6 lg:pb-8" : "pb-10 lg:pb-14"} pt-28 sm:px-8 sm:pt-32 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-36 xl:px-16 3xl:px-20`}>
        <motion.div style={{ y: textY, opacity: textOpacity }} className={aside ? "lg:col-span-7" : "lg:col-span-12"}>
          <motion.p
            className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-ember"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease }}
          >
            {kicker}
          </motion.p>
          <h1 className="font-display t-page uppercase">
            <span className="sr-only">{lines.join(" ")}</span>
            {lines.map((l, i) => (
              <span key={l + i} aria-hidden className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className={`block ${accentLast && i === lines.length - 1 ? "text-ember" : ""}`}
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.05, delay: 0.35 + i * 0.09, ease }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          {intro && (
            <motion.div
              className={`t-lead mt-6 max-w-xl text-pretty ${dark ? "text-cream/75" : "text-char/70"}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6, ease }}
            >
              {intro}
            </motion.div>
          )}
          {children}
        </motion.div>
        {aside && (
          <motion.div
            style={{ y: asideY }}
            className="relative lg:col-span-5"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease }}
          >
            {aside}
          </motion.div>
        )}
      </div>
    </header>
  );
}
