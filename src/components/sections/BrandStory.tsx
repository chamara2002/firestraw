"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Leaf, Snowflake, Sparkles } from "lucide-react";
import { useRef } from "react";
import { LogoMark } from "@/components/brand/Logo";
import { ClipReveal, Reveal, RevealHeading } from "@/components/ui/Reveal";
import { TLink } from "@/components/ui/TransitionLink";
import { ArrowRight } from "lucide-react";

const PILLARS = [
  {
    icon: Leaf,
    title: "Real ingredients",
    text: "Whole fruit, ceremonial matcha, proper espresso and real chocolate. If you can taste it, it's in there.",
  },
  {
    icon: Sparkles,
    title: "Made to order",
    text: "Nothing sits waiting. Every FIRESTRAW drink is built fresh the moment you order it.",
  },
  {
    icon: Snowflake,
    title: "Served ice cold",
    text: "Poured over plenty of ice and sealed in our signature clear cup, so it looks as good as it tastes.",
  },
];

export function BrandStory({ teaser = false }: { teaser?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["22%", "-22%"]);
  const rot = useTransform(scrollYProgress, [0, 1], [-30, 60]);

  return (
    <section ref={ref} aria-labelledby="about-title" className="relative overflow-hidden bg-sand/45 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12 xl:px-16 3xl:px-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Images */}
          <div className="relative order-2 lg:order-1 lg:col-span-6">
            <motion.div style={{ y: y1 }} className="relative aspect-[4/3.2] lg:mr-[14%]">
              <ClipReveal className="absolute inset-0 overflow-hidden rounded-[2rem]">
              <Image
                src="/images/lifestyle/barista.webp"
                alt="A FIRESTRAW barista smiling as she builds a fresh fruit drink at the counter"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              </ClipReveal>
            </motion.div>
            <motion.div
              style={{ y: y2 }}
              className="relative -mt-16 ml-auto w-[62%] overflow-hidden rounded-[1.5rem] border-[6px] border-cream shadow-[0_40px_80px_-40px_rgba(23,16,13,.6)] sm:-mt-24 lg:-mt-28"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/lifestyle/friends.webp"
                  alt="Two friends laughing over FIRESTRAW drinks on a sunny terrace"
                  fill
                  sizes="(min-width: 1024px) 28vw, 62vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
            <motion.div style={{ rotate: rot }} className="absolute -left-2 bottom-[18%] hidden sm:block lg:-left-8">
              <div className="relative grid h-32 w-32 place-items-center rounded-full bg-ember text-cream lg:h-36 lg:w-36">
                <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden>
                  <defs>
                    <path id="story-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0" />
                  </defs>
                  <text fill="currentColor" fontSize="10.5" fontWeight="700" letterSpacing="3.2">
                    <textPath href="#story-ring">FRESH · BOLD · FIRESTRAW · ICED ·</textPath>
                  </text>
                </svg>
                <LogoMark className="h-12 w-12" />
              </div>
            </motion.div>
          </div>

          {/* Copy */}
          <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-6 lg:pl-6">
            <Reveal>
              <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-ember">
                Our Story
              </p>
            </Reveal>
            <span id="about-title">
              <RevealHeading lines={["MORE THAN", "JUST A DRINK."]} className="font-display t-section" />
            </span>
            <Reveal delay={0.15}>
              <p className="t-lead mt-8 max-w-xl text-pretty text-char/80">
                FIRESTRAW started with a simple idea: a cold drink should be the best part of your day, not an afterthought. We
                build every cup around real ingredients and big, honest flavour — then serve it with the kind of energy that
                makes you want to share it.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-xl text-pretty leading-relaxed text-smoke">
                Born in Colombo, made for anyone who likes their drinks vivid, fresh and a little bit fearless.
              </p>
            </Reveal>

            {teaser && (
              <Reveal delay={0.25}>
                <TLink
                  href="/about"
                  className="group mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-char px-6 text-sm font-semibold text-cream transition-colors hover:bg-ember"
                >
                  Read our story
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </TLink>
              </Reveal>
            )}
            <ul className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 3xl:grid-cols-3">
              {PILLARS.map((p, i) => (
                <motion.li
                  key={p.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full gap-5 rounded-[1.5rem] bg-cream p-6 lg:flex 3xl:block"
                >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-char text-cream">
                      <p.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display t-card mt-5 uppercase lg:mt-0 3xl:mt-5">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-smoke">{p.text}</p>
                    </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
