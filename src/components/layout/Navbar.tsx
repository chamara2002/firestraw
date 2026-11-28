"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { TLink } from "@/components/ui/TransitionLink";
import { Logo } from "@/components/brand/Logo";
import { useStore } from "@/context/StoreContext";
import { BRAND, getProduct } from "@/data/products";
import { InstagramIcon, FacebookIcon, TikTokIcon } from "@/components/ui/SocialIcons";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/drinks", label: "Our Drinks" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const { count, setCartOpen, activeProduct } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Header tone follows the page underneath it
  const drink = pathname.startsWith("/drinks/") ? getProduct(pathname.split("/")[2] ?? "") : undefined;
  const t = pathname === "/" ? activeProduct.theme : drink?.theme;
  const known = ["/", "/drinks", "/about", "/contact", "/checkout"].includes(pathname) || !!drink;
  const darkHeader = pathname === "/about" || !known; // About + 404 have dark headers
  const pageInk = t ? t.ink : darkHeader ? "#FFF5E9" : "#17100D";
  const darkPage = t ? !!t.dark : darkHeader;
  const color = scrolled || menuOpen ? "#17100D" : pageInk;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease, delay: 0.15 }}
      >
        <motion.div
          className="mx-auto mt-0 flex h-[4.5rem] max-w-[110rem] items-center justify-between gap-4 px-5 transition-[margin,border-radius,box-shadow,background-color] duration-500 sm:px-8 lg:h-20 lg:px-12 xl:px-16 3xl:px-20"
          animate={{ color }}
          transition={{ duration: 0.5 }}
          style={{
            backgroundColor: scrolled && !menuOpen ? "rgba(255,245,233,.96)" : "rgba(255,245,233,0)",
            boxShadow: scrolled && !menuOpen ? "0 10px 30px -18px rgba(23,16,13,.45)" : "none",
          }}
        >
          <TLink href="/" aria-label="FIRESTRAW home" className="relative z-10 shrink-0" onClick={() => setMenuOpen(false)}>
            <Logo wordClass="text-[1.45rem] sm:text-[1.65rem]" />
          </TLink>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1 lg:gap-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <TLink
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className="group relative inline-flex h-10 items-center px-3 text-sm font-semibold tracking-wide lg:px-4"
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3 bottom-1.5 h-[2px] origin-left rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:inset-x-4 ${
                        isActive(l.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
              className="relative grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-current/10"
            >
              <ShoppingBag className="h-[1.35rem] w-[1.35rem]" aria-hidden />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[0.68rem] font-bold tabular-nums text-cream"
                  >
                    {count > 99 ? "99+" : count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <TLink
              href="/drinks"
              className={`hidden h-11 items-center rounded-full px-5 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-ember sm:inline-flex ${
                darkPage && !scrolled ? "bg-ember" : "bg-char"
              }`}
            >
              Shop Now
            </TLink>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-current/10 md:hidden"
            >
              {menuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
            </button>
          </div>
        </motion.div>
      </motion.header>

      <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} isActive={isActive} />
    </>
  );
}

function MobileNavigation({ open, onClose, isActive }: { open: boolean; onClose: () => void; isActive: (h: string) => boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col bg-cream px-5 pb-8 pt-28 text-char sm:px-8 md:hidden"
          initial={{ clipPath: "circle(0% at 92% 2.2rem)" }}
          animate={{ clipPath: "circle(150% at 92% 2.2rem)" }}
          exit={{ clipPath: "circle(0% at 92% 2.2rem)" }}
          transition={{ duration: 0.65, ease }}
        >
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {NAV_LINKS.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.div initial={{ y: "100%" }} animate={{ y: "0%" }} transition={{ duration: 0.7, delay: 0.15 + i * 0.06, ease }}>
                    <TLink
                      href={l.href}
                      onClick={onClose}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={`font-display flex items-center gap-3 py-2 text-[clamp(3rem,15vw,4.5rem)] uppercase transition-colors hover:text-ember ${
                        isActive(l.href) ? "text-ember" : ""
                      }`}
                    >
                      {l.label}
                    </TLink>
                  </motion.div>
                </li>
              ))}
            </ul>
          </nav>
          <motion.div
            className="mt-auto space-y-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
          >
            <TLink
              href="/drinks"
              onClick={onClose}
              className="flex h-14 items-center justify-center rounded-full bg-ember text-base font-semibold text-cream"
            >
              Shop Now
            </TLink>
            <div className="flex items-center justify-between text-sm text-smoke">
              <a href={`mailto:${BRAND.contact.email}`}>{BRAND.contact.email}</a>
              <div className="flex gap-2">
                <a href={BRAND.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="FIRESTRAW on Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-char/15">
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a href={BRAND.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="FIRESTRAW on Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-char/15">
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a href={BRAND.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="FIRESTRAW on TikTok" className="grid h-10 w-10 place-items-center rounded-full border border-char/15">
                  <TikTokIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
