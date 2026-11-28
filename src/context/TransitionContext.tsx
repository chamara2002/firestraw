"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { LogoMark } from "@/components/brand/Logo";
import { getProduct } from "@/data/products";

type Phase = "idle" | "cover" | "reveal";

type Ctx = {
  navigate: (href: string) => void;
  phase: Phase;
};

const TransitionCtx = createContext<Ctx | null>(null);

const COVER = [0.76, 0, 0.24, 1] as const;

/** Friendly label shown on the curtain while the next page loads. */
function labelFor(path: string) {
  if (path === "/") return "Home";
  if (path === "/drinks") return "Our Drinks";
  if (path.startsWith("/drinks/")) return getProduct(path.split("/")[2] ?? "")?.name ?? "Our Drinks";
  if (path === "/about") return "Our Story";
  if (path === "/contact") return "Contact";
  if (path === "/checkout") return "Checkout";
  return "FIRESTRAW";
}

function colourFor(path: string) {
  if (path.startsWith("/drinks/")) return getProduct(path.split("/")[2] ?? "")?.theme.bg ?? "#FF4A1C";
  return "#FF4A1C";
}

export function scrollToHash(hash: string, smooth = true) {
  if (!hash) return;
  const el = document.getElementById(decodeURIComponent(hash.replace("#", "")));
  el?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

/**
 * Cinematic page transitions for the App Router.
 * Two stacked panels (flavour colour, then char with the logo) wipe up to
 * cover the screen, the route changes underneath, then they lift away while
 * the new page's content animates in (see app/template.tsx).
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const [accent, setAccent] = useState("#FF4A1C");
  const pending = useRef<{ path: string; full: string; hash: string } | null>(null);
  const phaseRef = useRef<Phase>("idle");
  phaseRef.current = phase;

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) {
        window.location.href = href;
        return;
      }
      const full = url.pathname + url.search + url.hash;
      if (url.pathname === window.location.pathname) {
        if (url.hash) scrollToHash(url.hash);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (phaseRef.current !== "idle") return;
      if (reduce) {
        router.push(full);
        return;
      }
      router.prefetch(url.pathname);
      pending.current = { path: url.pathname, full, hash: url.hash };
      setLabel(labelFor(url.pathname));
      setAccent(colourFor(url.pathname));
      setPhase("cover");
    },
    [reduce, router],
  );

  const onCovered = useCallback(() => {
    const p = pending.current;
    if (!p) return;
    router.push(p.full, { scroll: false });
  }, [router]);

  // Route has changed underneath the curtain → jump to top, then reveal
  useEffect(() => {
    const p = pending.current;
    if (!p || pathname !== p.path) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    const t = window.setTimeout(() => {
      setPhase("reveal");
      if (p.hash) window.setTimeout(() => scrollToHash(p.hash), 700);
      pending.current = null;
    }, 120);
    return () => window.clearTimeout(t);
  }, [pathname]);

  // Safety net: never leave the curtain down
  useEffect(() => {
    if (phase !== "cover") return;
    const t = window.setTimeout(() => {
      if (phaseRef.current === "cover") {
        pending.current = null;
        setPhase("reveal");
      }
    }, 6000);
    return () => window.clearTimeout(t);
  }, [phase]);

  const panel = (delay: number) => ({
    idle: { y: "100%", transition: { duration: 0 } },
    cover: { y: "0%", transition: { duration: 0.65, ease: COVER, delay } },
    reveal: { y: "-100%", transition: { duration: 0.75, ease: COVER, delay: 0.12 - delay } },
  });

  return (
    <TransitionCtx.Provider value={{ navigate, phase }}>
      {children}
      <div
        aria-hidden={phase === "idle"}
        className="pointer-events-none fixed inset-0 z-[95] overflow-hidden"
        style={{ pointerEvents: phase === "idle" ? "none" : "auto", visibility: phase === "idle" ? "hidden" : "visible" }}
      >
        <motion.div
          className="absolute inset-0 rounded-t-[2.5rem]"
          style={{ backgroundColor: accent }}
          variants={panel(0)}
          initial={false}
          animate={phase}
        />
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-char text-cream"
          variants={panel(0.1)}
          initial={false}
          animate={phase}
          onAnimationComplete={(def) => {
            if (def === "cover") onCovered();
            if (def === "reveal") setPhase("idle");
          }}
        >
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={false}
            animate={phase === "cover" ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: phase === "reveal" ? -30 : 30, scale: 0.96 }}
            transition={{ duration: 0.5, delay: phase === "cover" ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            <LogoMark className="h-16 w-16 sm:h-20 sm:w-20" />
            <p className="font-display text-[clamp(2.6rem,7vw,5.5rem)] uppercase">{label}</p>
            <span className="relative h-[3px] w-32 overflow-hidden rounded-full bg-cream/15">
              <motion.span
                className="absolute inset-y-0 left-0 w-1/2 rounded-full"
                style={{ backgroundColor: accent }}
                animate={phase === "cover" ? { x: ["-100%", "200%"] } : { x: "-100%" }}
                transition={phase === "cover" ? { duration: 1, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
              />
            </span>
          </motion.div>
        </motion.div>
      </div>
    </TransitionCtx.Provider>
  );
}

export function usePageTransition() {
  const ctx = useContext(TransitionCtx);
  if (!ctx) throw new Error("usePageTransition must be used inside <TransitionProvider>");
  return ctx;
}
