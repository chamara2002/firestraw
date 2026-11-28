"use client";

import { useEffect, useRef } from "react";

/** Small scroll "dash" on the right edge; only visible while scrolling. */
export function ScrollDash() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: number | undefined;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const p = window.scrollY / max;
      const h = 48;
      el.style.transform = `translateY(${p * (window.innerHeight - h - 16) + 8}px)`;
      el.style.opacity = "1";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (el.style.opacity = "0"), 700);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed right-1 top-0 z-[90] h-12 w-1 rounded-full bg-char/50 opacity-0 transition-opacity duration-300"
    />
  );
}
