"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useId, useState } from "react";
import { EMAIL_RE } from "@/lib/format";
import { RevealHeading, Reveal } from "@/components/ui/Reveal";
import { F_PATH, S_PATH } from "@/components/brand/Logo";

type Status = "idle" | "loading" | "success" | "error";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const id = useId();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setStatus("error");
      setError("Please enter your email address.");
      return;
    }
    if (!EMAIL_RE.test(value)) {
      setStatus("error");
      setError("That email doesn't look right — check for typos.");
      return;
    }
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="newsletter" aria-labelledby="newsletter-title" className="relative overflow-hidden bg-ember py-16 text-cream sm:py-20 lg:py-24">
      {/* oversized monogram texture */}
      <svg aria-hidden viewBox="0 0 100 100" className="pointer-events-none absolute -right-[10%] -top-[20%] h-[140%] opacity-[.09]">
        <path d={`${F_PATH}${S_PATH}`} fill="none" stroke="#17100D" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div className="relative mx-auto grid max-w-[110rem] grid-cols-1 items-end gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12 xl:px-16 3xl:px-20">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em]">
              Newsletter
            </p>
          </Reveal>
          <span id="newsletter-title">
            <RevealHeading lines={["STAY IN", "THE LOOP."]} className="font-display t-section" />
          </span>
        </div>

        <Reveal delay={0.15} className="lg:col-span-5 lg:pb-4">
          <p className="t-lead mb-6 max-w-md text-pretty text-cream/90">
            New flavours, seasonal drops and members-only treats. One email a month — no spam, ever.
          </p>
          <form onSubmit={onSubmit} noValidate className="relative">
            <label htmlFor={id} className="sr-only">
              Email address
            </label>
            <div
              className={`flex items-center gap-2 rounded-full bg-cream p-1.5 pl-6 text-char shadow-[0_20px_40px_-20px_rgba(0,0,0,.5)] ring-2 transition-shadow ${
                status === "error" ? "ring-char" : "ring-transparent focus-within:ring-char/40"
              }`}
            >
              <input
                id={id}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "loading") setStatus("idle");
                }}
                aria-invalid={status === "error"}
                aria-describedby={`${id}-msg`}
                className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-char/40"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-char px-5 text-sm font-semibold text-cream transition-colors hover:bg-[#2d211c] disabled:opacity-70 sm:px-6"
              >
                {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
                Subscribe
                {status !== "loading" && <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden />}
              </button>
            </div>
            <div id={`${id}-msg`} aria-live="polite" className="min-h-[2.5rem] pt-3 pl-6 text-sm font-medium">
              <AnimatePresence mode="wait">
                {status === "error" && (
                  <motion.p key="err" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-char">
                    {error}
                  </motion.p>
                )}
                {status === "success" && (
                  <motion.p key="ok" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-cream text-ember">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    You&apos;re in! Watch your inbox for the next drop.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
