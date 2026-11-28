"use client";

import Image from "next/image";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { Flame } from "lucide-react";
import { useRef } from "react";
import { ClipReveal, CountUp, Reveal, RevealHeading } from "@/components/ui/Reveal";

const MARQUEE = ["Ignite Your Taste", "Made Fresh Daily", "Real Ingredients", "Served Ice Cold", "Colombo Born"];

export function Marquee({ tone = "dark" }: { tone?: "dark" | "ember" }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(smooth, [-2500, 0, 2500], [8, 0, -8]);
  const dir = useRef(1);
  // wrap between -50% and 0% (the track holds two identical halves)
  const x = useTransform(baseX, (v) => `${((((v % 50) + 50) % 50) - 50).toFixed(3)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const b = boost.get();
    if (b < -0.05) dir.current = -1;
    else if (b > 0.05) dir.current = 1;
    const move = dir.current * 2.2 * (delta / 1000) * (1 + Math.abs(b));
    baseX.set(baseX.get() - move);
  });

  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden border-y py-5 ${tone === "dark" ? "border-char bg-char text-cream" : "border-ember bg-ember text-cream"}`}
    >
      <motion.div className="flex w-max" style={{ x, skewX: skew }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {items.map((m, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span className="font-display px-6 text-[clamp(1.8rem,3.4vw,3.2rem)] uppercase">{m}</span>
                <Flame className={`h-6 w-6 ${tone === "dark" ? "text-ember" : "text-char"}`} fill="currentColor" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function FeaturedExperience() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBig = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const ySmall = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.15, 1]);

  return (
    <section ref={ref} aria-labelledby="featured-title" className="relative overflow-hidden bg-char py-16 text-cream sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-[110rem] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 xl:px-16 3xl:px-20">
        <div className="lg:col-span-6 xl:col-span-5">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-ember">
              The Experience
            </p>
          </Reveal>
          <span id="featured-title">
            <RevealHeading
              lines={["FLAVOUR", "THAT", "IGNITES."]}
              className="font-display t-section [&>span:last-child]:text-ember"
            />
          </span>
          <Reveal delay={0.2}>
            <p className="t-lead mt-8 max-w-md text-pretty text-cream/75">
              Every sip brings something extraordinary. Discover bold flavours, refreshing combinations and moments worth enjoying.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-cream/15 pt-8">
              {[
                ["05", "Signature drinks"],
                ["02", "Cup sizes"],
                ["100%", "Made to order"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display display-wide text-3xl tabular-nums tracking-tight lg:text-4xl">
                    <CountUp value={n} />
                  </dd>
                  <dd className="mt-1 text-xs uppercase tracking-[0.16em] text-cream/55">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6 xl:col-span-7">
          <ClipReveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[16/12] lg:aspect-[4/4.4] xl:aspect-[16/12]">
            <motion.div className="absolute inset-[-8%]" style={{ y: yBig, scale }}>
              <Image
                src="/images/lifestyle/flavour-ignites.webp"
                alt="A smiling woman holding a FIRESTRAW tropical fruit drink at a sunny outdoor café"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-[60%_30%]"
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-char/50 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-sm font-medium text-cream/90 sm:bottom-8 sm:left-8">
              <span className="font-display mr-2 text-2xl text-cream">Mango Sunfire</span> in the wild
            </p>
          </ClipReveal>
          <motion.div
            style={{ y: ySmall }}
            className="absolute -bottom-10 -left-4 hidden w-[42%] overflow-hidden rounded-[1.5rem] border-[6px] border-char shadow-2xl sm:block lg:-left-16"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/lifestyle/cafe-table.webp"
                alt="FIRESTRAW matcha, caramel, strawberry, tropical and mocha drinks lined up on a café table"
                fill
                sizes="(min-width: 1024px) 24vw, 40vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
