"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  label: string;
  variant?: "drawer" | "modal";
  children: ReactNode;
  className?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

let locks = 0;

/** Accessible overlay: focus trap, Escape to close, scroll lock, focus restore. */
export function Dialog({ open, onClose, label, variant = "modal", children, className = "" }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    locks += 1;
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      const first = panel.current?.querySelector<HTMLElement>("[data-autofocus]") ?? panel.current?.querySelector<HTMLElement>(FOCUSABLE);
      first?.focus({ preventScroll: true });
    }, 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeRef.current();
      }
      if (e.key === "Tab" && panel.current) {
        const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      locks -= 1;
      if (locks <= 0) {
        locks = 0;
        document.documentElement.style.overflow = "";
      }
      prev?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const drawer = variant === "drawer";

  return (
    <AnimatePresence>
      {open && (
        <div className={`fixed inset-0 z-[60] flex ${drawer ? "justify-end" : "items-end justify-center sm:items-center sm:p-6"}`}>
          <motion.button
            type="button"
            aria-label="Close"
            tabIndex={-1}
            className="absolute inset-0 cursor-default bg-char/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className={`relative flex flex-col bg-cream text-char shadow-2xl ${
              drawer
                ? "h-full w-full max-w-[30rem]"
                : "max-h-[92svh] w-full max-w-5xl overflow-hidden rounded-t-[2rem] sm:max-h-[90svh] sm:rounded-[2rem]"
            } ${className}`}
            initial={drawer ? { x: "100%" } : { y: "8%", opacity: 0, scale: 0.97 }}
            animate={drawer ? { x: 0 } : { y: 0, opacity: 1, scale: 1 }}
            exit={drawer ? { x: "100%" } : { y: "6%", opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease }}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
