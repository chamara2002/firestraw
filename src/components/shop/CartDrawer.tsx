"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { SIZES, getProduct } from "@/data/products";
import { formatLKR } from "@/lib/format";
import { unitPrice, useStore } from "@/context/StoreContext";
import { Dialog } from "@/components/ui/Dialog";
import { TLink } from "@/components/ui/TransitionLink";
import { usePageTransition } from "@/context/TransitionContext";

export function CartDrawer() {
  const { cartOpen, setCartOpen, lines, setQty, removeLine, subtotal, count } = useStore();
  const { navigate } = usePageTransition();
  const close = () => setCartOpen(false);

  return (
    <Dialog open={cartOpen} onClose={close} label="Shopping bag" variant="drawer">
      <header className="flex items-center justify-between border-b border-char/10 px-6 py-5">
        <h2 className="font-display text-3xl uppercase">
          Your Bag <span className="align-top text-base text-smoke">({count})</span>
        </h2>
        <button type="button" onClick={close} aria-label="Close bag" className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-char/10">
          <X className="h-5 w-5" aria-hidden />
        </button>
      </header>

      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-ash">
            <ShoppingBag className="h-8 w-8 text-smoke" aria-hidden />
          </span>
          <p className="font-display mt-6 text-4xl uppercase">Your bag is empty</p>
          <p className="mt-3 max-w-xs text-smoke">Pick a flavour and we&apos;ll get it ice cold for you.</p>
          <TLink
            href="/drinks"
            onClick={close}
            className="mt-8 inline-flex h-12 items-center rounded-full bg-char px-7 text-sm font-semibold text-cream transition-colors hover:bg-ember"
          >
            Browse Drinks
          </TLink>
        </div>
      ) : (
        <>
          <ul className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-6">
            <AnimatePresence initial={false}>
              {lines.map((line) => {
                const p = getProduct(line.productId)!;
                const size = SIZES.find((s) => s.id === line.size)!;
                return (
                  <motion.li
                    key={line.key}
                    layout
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="flex gap-4 overflow-hidden rounded-[1.25rem] bg-white p-3"
                  >
                    <div
                      className="relative h-28 w-24 shrink-0 overflow-hidden rounded-[1rem]"
                      style={{ background: `radial-gradient(circle at 50% 35%, ${p.theme.glow}, ${p.theme.bg})` }}
                    >
                      <Image src={p.image} alt={p.name} fill sizes="96px" className="object-contain p-1.5" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-2xl uppercase">{p.name}</h3>
                          <p className="text-xs font-medium uppercase tracking-[0.14em] text-smoke">
                            {size.label} · {size.volume} · {formatLKR(unitPrice(p.id, line.size))}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          aria-label={`Remove ${p.name} (${size.label}) from bag`}
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-smoke transition-colors hover:bg-ash hover:text-char"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <QtyControl
                          value={line.qty}
                          label={`${p.name} ${size.label}`}
                          onChange={(q) => setQty(line.key, q)}
                        />
                        <p className="font-semibold tabular-nums">{formatLKR(unitPrice(p.id, line.size) * line.qty)}</p>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          <footer className="border-t border-char/10 px-6 pb-6 pt-5">
            <div className="flex items-center justify-between text-smoke">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatLKR(subtotal)}</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-sm text-smoke">
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-display display-wide text-3xl tabular-nums tracking-tight">{formatLKR(subtotal)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                navigate("/checkout");
              }}
              className="mt-5 flex h-14 w-full items-center justify-center rounded-full bg-ember text-base font-semibold text-cream transition-colors hover:bg-ember-deep"
            >
              Checkout · {formatLKR(subtotal)}
            </button>
            <button type="button" onClick={close} className="mt-2 h-11 w-full text-sm font-semibold text-smoke transition-colors hover:text-char">
              Continue shopping
            </button>
          </footer>
        </>
      )}
    </Dialog>
  );
}

export function QtyControl({ value, onChange, label, min = 0 }: { value: number; onChange: (v: number) => void; label: string; min?: number }) {
  return (
    <div className="inline-flex items-center rounded-full border border-char/15" role="group" aria-label={`Quantity for ${label}`}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Decrease quantity"
        className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-ash disabled:opacity-40"
        disabled={value <= Math.max(min, 1) && min > 0}
      >
        <Minus className="h-3.5 w-3.5" aria-hidden />
      </button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(99, value + 1))}
        aria-label="Increase quantity"
        className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-ash"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden />
      </button>
    </div>
  );
}
