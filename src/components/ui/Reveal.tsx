"use client";

import { animate, motion, useInView, useMotionValue, useTransform, type HTMLMotionProps } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: true, margin: "0px 0px -12% 0px" } as const;

type Props = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  x?: number;
  /** 3D tip-forward entrance for cards */
  tilt?: boolean;
  /** soft focus-pull while entering (default on) */
  blur?: boolean;
  scale?: number;
};

/** Scroll-triggered entrance used across every page. */
export function Reveal({ delay = 0, y = 40, x = 0, tilt = false, blur = true, scale = 1, children, style, ...rest }: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: tilt ? Math.max(y, 70) : y,
        x,
        scale,
        rotateX: tilt ? 24 : 0,
        filter: blur ? "blur(10px)" : "blur(0px)",
      }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, rotateX: 0, filter: "blur(0px)" }}
      viewport={VIEW}
      transition={{ duration: tilt ? 1.1 : 0.95, delay, ease }}
      style={{ transformPerspective: 1100, transformOrigin: "50% 100%", ...style }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Large heading with per-line masked reveal and a slight kick. */
const headingLine = {
  hidden: { y: "110%", rotate: 4 },
  show: (i: number) => ({ y: "0%", rotate: 0, transition: { duration: 1.05, delay: i * 0.1, ease } }),
};

export function RevealHeading({
  lines,
  className = "",
  as = "h2",
}: {
  lines: string[];
  className?: string;
  as?: "h2" | "h3";
}) {
  // The trigger lives on the (always visible) heading box — the masked
  // lines themselves start fully clipped, so they can't be observed directly.
  const Tag = as === "h3" ? motion.h3 : motion.h2;
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={VIEW}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((l, i) => (
        <span key={l + i} aria-hidden className="block overflow-hidden pb-[0.05em]">
          <motion.span className="block origin-bottom-left" variants={headingLine} custom={i}>
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Photo reveal: the frame wipes open from the bottom while the picture
 * inside settles from a slight zoom — the classic editorial unveil.
 */
export function ClipReveal({
  children,
  className = "",
  radius = "2rem",
  delay = 0,
  from = "bottom",
}: {
  children: ReactNode;
  className?: string;
  radius?: string;
  delay?: number;
  from?: "bottom" | "left" | "right";
}) {
  const hidden =
    from === "left"
      ? `inset(0% 100% 0% 0% round ${radius})`
      : from === "right"
        ? `inset(0% 0% 0% 100% round ${radius})`
        : `inset(100% 0% 0% 0% round ${radius})`;
  return (
    <motion.div
      className={className}
      initial={{ clipPath: hidden }}
      whileInView={{ clipPath: `inset(0% 0% 0% 0% round ${radius})` }}
      viewport={VIEW}
      transition={{ duration: 1.3, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={VIEW}
        transition={{ duration: 1.8, delay, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Number that counts up when scrolled into view (keeps any suffix like "%"). */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, VIEW);
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const pad = match ? match[1].length : 0;
  const suffix = match ? match[2] : value;
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => `${String(Math.round(v)).padStart(pad, "0")}${suffix}`);
  useEffect(() => {
    if (!inView || !match) return;
    const c = animate(mv, target, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!match) return <span className={className}>{value}</span>;
  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}
