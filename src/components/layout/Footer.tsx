"use client";

import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { BRAND, PRODUCTS } from "@/data/products";
import { Logo } from "@/components/brand/Logo";
import { TLink } from "@/components/ui/TransitionLink";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/ui/SocialIcons";
import { NAV_LINKS } from "./Navbar";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { href: BRAND.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: BRAND.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: BRAND.social.tiktok, label: "TikTok", Icon: TikTokIcon },
  ];

  return (
    <footer className="relative overflow-hidden bg-char text-cream">
      <div className="mx-auto max-w-[110rem] px-5 pt-16 sm:px-8 lg:px-12 lg:pt-20 xl:px-16 3xl:px-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Logo wordClass="text-[1.9rem]" markClass="h-12 w-12" />
            <p className="mt-6 max-w-sm text-pretty leading-relaxed text-cream/65">{BRAND.description}</p>
            <div className="mt-8 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`FIRESTRAW on ${label}`}
                  className="grid h-12 w-12 place-items-center rounded-full border border-cream/20 hover:border-ember hover:bg-ember"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-cream/45">Explore</h2>
            <ul className="mt-6 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <TLink href={l.href} className="text-lg transition-colors hover:text-ember">
                    {l.label}
                  </TLink>
                </li>
              ))}
              <li>
                <TLink href="/#newsletter" className="text-lg transition-colors hover:text-ember">
                  Newsletter
                </TLink>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-cream/45">Drinks</h2>
            <ul className="mt-6 space-y-3">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <TLink href={`/drinks/${p.id}`} className="text-left text-lg transition-colors hover:text-ember">
                    {p.name}
                  </TLink>
                </li>
              ))}
            </ul>
          </div>

          <address className="col-span-2 not-italic lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-cream/45">Contact</h2>
            <ul className="mt-6 space-y-4">
              <li>
                <a href={BRAND.contact.phoneHref} className="group flex items-center gap-3 text-lg transition-colors hover:text-ember">
                  <Phone className="h-4 w-4 text-ember" aria-hidden /> {BRAND.contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.contact.email}`} className="flex items-center gap-3 text-lg transition-colors hover:text-ember">
                  <Mail className="h-4 w-4 text-ember" aria-hidden /> {BRAND.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-lg">
                <MapPin className="h-4 w-4 text-ember" aria-hidden /> {BRAND.contact.address}
              </li>
            </ul>
          </address>
        </div>

        <div
          aria-hidden
          className="font-display mt-8 flex select-none justify-center overflow-hidden whitespace-nowrap text-center text-[21.5vw] leading-[0.78] text-cream/[.06] lg:mt-10 3xl:text-[min(21.5vw,26rem)]">
          FIRESTRAW
        </div>

        <div className="grid grid-cols-1 items-center gap-4 border-t border-cream/10 py-8 text-center text-sm text-cream/50 sm:grid-cols-3 sm:text-left">
          <p>© {year} FIRESTRAW. All rights reserved.</p>
          <p className="font-display order-first text-xl text-cream/70 sm:order-none sm:text-center">{BRAND.tagline}</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center justify-center gap-2 transition-colors hover:text-cream sm:justify-self-end"
          >
            Back to top <ArrowUp className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
