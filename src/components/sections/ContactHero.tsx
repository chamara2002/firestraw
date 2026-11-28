"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND } from "@/data/products";
import { LogoMark } from "@/components/brand/Logo";
import { InstagramIcon } from "@/components/ui/SocialIcons";

const ease = [0.22, 1, 0.36, 1] as const;

type Msg = { from: "you" | "fs"; text: string };

const CHAT: Msg[] = [
  { from: "you", text: "Hi! Do you do drinks for events?" },
  { from: "fs", text: "We'd love to — send us the date, place and how many guests." },
  { from: "you", text: "Perfect. And is the Mango Sunfire back?" },
  { from: "fs", text: "It's our seasonal special right now. Ignite your taste!" },
];

/** Contact header: an ember panel with a playful live-chat style conversation. */
export function ContactHero() {
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  // Play the conversation once: typing dots, then each bubble
  useEffect(() => {
    if (shown >= CHAT.length) return;
    const startTyping = window.setTimeout(() => setTyping(true), shown === 0 ? 700 : 500);
    const reveal = window.setTimeout(() => {
      setTyping(false);
      setShown((n) => n + 1);
    }, shown === 0 ? 1500 : 1500);
    return () => {
      window.clearTimeout(startTyping);
      window.clearTimeout(reveal);
    };
  }, [shown]);

  const next = CHAT[shown];

  const chips = [
    { href: BRAND.contact.phoneHref, label: BRAND.contact.phone, Icon: Phone },
    { href: `mailto:${BRAND.contact.email}`, label: BRAND.contact.email, Icon: Mail },
    { href: BRAND.social.instagram, label: "@firestraw", Icon: InstagramIcon, external: true },
  ];

  return (
    <div className="bg-cream p-1.5 sm:p-2">
      <header className="grain relative isolate overflow-hidden rounded-[1.75rem] bg-ember text-char sm:rounded-[2.5rem]">
        {/* soft light + monogram texture */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_80%_at_80%_40%,rgba(255,200,160,.45),transparent_70%)]" />
        <svg aria-hidden viewBox="0 0 100 100" className="pointer-events-none absolute -bottom-[30%] -left-[6%] -z-10 h-[90%] opacity-[.08]">
          <g fill="none" stroke="#17100D" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 76V32c0-4 2-6 6-6h15M23 51h15" />
            <path d="M78 33c-3-6-23-7-23 5s23 9 23 22c0 15-24 16-29 7" />
          </g>
        </svg>

        <div className="mx-auto grid max-w-[110rem] grid-cols-1 items-center gap-10 px-5 pb-10 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-14 lg:pt-32 xl:px-16">
          {/* Copy */}
          <div className="lg:col-span-6">
            <motion.p
              className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-cream"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease }}
            >
              Contact
            </motion.p>
            <h1 className="font-display t-page uppercase">
              <span className="sr-only">Say hello. We don&apos;t bite.</span>
              {["SAY HELLO.", "WE DON'T BITE."].map((l, i) => (
                <span key={l} aria-hidden className="block overflow-hidden pb-[0.05em]">
                  <motion.span
                    className={`block origin-bottom-left ${i === 1 ? "text-cream" : ""}`}
                    initial={{ y: "110%", rotate: 4 }}
                    animate={{ y: "0%", rotate: 0 }}
                    transition={{ duration: 1, delay: 0.35 + i * 0.1, ease }}
                  >
                    {l}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              className="t-lead mt-6 max-w-lg text-pretty text-char/80"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease }}
            >
              Orders, events, collabs or just a flavour suggestion — drop us a line and the FIRESTRAW team will get back to you.
            </motion.p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {chips.map(({ href, label, Icon, external }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.75 + i * 0.07, ease }}
                >
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-cream px-4 text-sm font-semibold text-char transition-all duration-300 hover:-translate-y-0.5 hover:bg-char hover:text-cream"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Chat */}
          <motion.div
            className="lg:col-span-6 lg:pl-6"
            initial={{ opacity: 0, y: 40, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1, delay: 0.45, ease }}
          >
            <div
              aria-label="Example conversation with FIRESTRAW"
              role="img"
              className="relative mx-auto w-full max-w-md rounded-[2rem] bg-char p-4 text-cream shadow-[0_40px_80px_-40px_rgba(23,16,13,.8)] sm:p-5"
            >
              <div className="flex items-center gap-3 border-b border-cream/10 pb-4">
                <LogoMark className="h-10 w-10" />
                <div className="leading-tight">
                  <p className="font-display text-xl">FIRESTRAW</p>
                  <p className="flex items-center gap-1.5 text-xs text-cream/60">
                    <span className="h-2 w-2 rounded-full bg-[#7BD389]" aria-hidden /> Ask us anything
                  </p>
                </div>
              </div>

              <ul className="flex min-h-[17rem] flex-col justify-end gap-2.5 pt-4" aria-hidden>
                <AnimatePresence initial={false}>
                  {CHAT.slice(0, shown).map((m, i) => (
                    <motion.li
                      key={i}
                      layout
                      initial={{ opacity: 0, y: 16, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      className={`max-w-[82%] rounded-[1.25rem] px-4 py-2.5 text-sm leading-snug ${
                        m.from === "you" ? "self-end rounded-br-md bg-cream text-char" : "self-start rounded-bl-md bg-ember text-cream"
                      }`}
                      style={{ transformOrigin: m.from === "you" ? "100% 100%" : "0% 100%" }}
                    >
                      {m.text}
                    </motion.li>
                  ))}
                  {typing && next && (
                    <motion.li
                      key="typing"
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
                      className={`flex gap-1 rounded-full px-4 py-3 ${next.from === "you" ? "self-end bg-cream/90" : "self-start bg-ember"}`}
                    >
                      {[0, 1, 2].map((d) => (
                        <motion.span
                          key={d}
                          className={`h-1.5 w-1.5 rounded-full ${next.from === "you" ? "bg-char" : "bg-cream"}`}
                          animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 0.7, repeat: Infinity, delay: d * 0.12 }}
                        />
                      ))}
                    </motion.li>
                  )}
                </AnimatePresence>
              </ul>

              <a
                href="#message"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("message")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  window.setTimeout(() => document.getElementById("ct-name")?.focus({ preventScroll: true }), 700);
                }}
                className="mt-4 flex h-12 items-center justify-between rounded-full bg-cream/10 pl-5 pr-1.5 text-sm text-cream/60 transition-colors hover:bg-cream/15"
              >
                Write your message…
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ember text-cream">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </header>
    </div>
  );
}
