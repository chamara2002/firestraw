"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Toast() {
  const { toast, setCartOpen, cartOpen } = useStore();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[70] flex justify-center px-4">
      <AnimatePresence>
        {toast && !cartOpen && (
          <motion.div
            key={toast.id}
            initial={{ y: 40, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-char py-2 pl-2 pr-2 text-sm text-cream shadow-2xl"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ember">
              <Check className="h-4 w-4" aria-hidden />
            </span>
            <span className="font-medium">{toast.message}</span>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="ml-1 h-8 rounded-full bg-cream px-4 text-xs font-bold uppercase tracking-[0.12em] text-char transition-colors hover:bg-sand"
            >
              View bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
