"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PRODUCTS, SIZES, getProduct, type Product, type SizeId } from "@/data/products";

export type CartLine = { key: string; productId: string; size: SizeId; qty: number };

type Toast = { id: number; message: string };

type StoreValue = {
  /* cart */
  lines: CartLine[];
  count: number;
  subtotal: number;
  addToCart: (productId: string, size?: SizeId, qty?: number) => void;
  addLineup: () => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  linePrice: (line: CartLine) => number;
  /* ui */
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  /* hero showcase */
  activeIndex: number;
  setActiveIndex: (i: number) => void;
  activeProduct: Product;
  /** true once the saved cart has been read from localStorage */
  hydrated: boolean;
  /* feedback */
  toast: Toast | null;
};

const StoreContext = createContext<StoreValue | null>(null);
const STORAGE_KEY = "firestraw-cart-v1";

export const unitPrice = (productId: string, size: SizeId) => {
  const p = getProduct(productId);
  const s = SIZES.find((x) => x.id === size);
  return (p?.price ?? 0) + (s?.extra ?? 0);
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeIndex, setActiveIndexRaw] = useState(0);
  const [toast, setToast] = useState<Toast | null>(null);

  // Restore cart from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) {
          setLines(
            parsed.filter(
              (l) => getProduct(l.productId) && SIZES.some((s) => s.id === l.size) && Number.isFinite(l.qty) && l.qty > 0,
            ),
          );
        }
      }
    } catch {
      /* storage unavailable — cart simply starts empty */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore quota / private-mode errors */
    }
  }, [lines, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const addToCart = useCallback((productId: string, size: SizeId = "regular", qty = 1) => {
    const key = `${productId}__${size}`;
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
      return [...prev, { key, productId, size, qty }];
    });
    const p = getProduct(productId);
    setToast({ id: Date.now(), message: `${p?.name ?? "Drink"} added to your bag` });
  }, []);

  const addLineup = useCallback(() => {
    setLines((prev) => {
      let next = [...prev];
      PRODUCTS.forEach((p) => {
        const key = `${p.id}__regular`;
        const ex = next.find((l) => l.key === key);
        next = ex
          ? next.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + 1) } : l))
          : [...next, { key, productId: p.id, size: "regular", qty: 1 }];
      });
      return next;
    });
    setToast({ id: Date.now(), message: `All ${PRODUCTS.length} signature drinks added` });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l)),
    );
  }, []);

  const removeLine = useCallback((key: string) => setLines((prev) => prev.filter((l) => l.key !== key)), []);
  const clearCart = useCallback(() => setLines([]), []);
  const linePrice = useCallback((l: CartLine) => unitPrice(l.productId, l.size) * l.qty, []);

  const count = useMemo(() => lines.reduce((n, l) => n + l.qty, 0), [lines]);
  const subtotal = useMemo(() => lines.reduce((n, l) => n + unitPrice(l.productId, l.size) * l.qty, 0), [lines]);

  const setActiveIndex = useCallback((i: number) => {
    const n = PRODUCTS.length;
    setActiveIndexRaw(((i % n) + n) % n);
  }, []);



  const value: StoreValue = {
    lines,
    count,
    subtotal,
    addToCart,
    addLineup,
    setQty,
    removeLine,
    clearCart,
    linePrice,
    cartOpen,
    setCartOpen,
    activeIndex,
    setActiveIndex,
    activeProduct: PRODUCTS[activeIndex],
    hydrated,
    toast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
