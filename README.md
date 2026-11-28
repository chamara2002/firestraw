# FIRESTRAW — Website

Premium interactive beverage site for **FIRESTRAW · Ignite Your Taste.**
Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production check
```

Requires Node.js 18.18+ (20 or 22 recommended).

## Deploy to Vercel

1. Push this project to the GitHub repository (`chamara2002/firestraw`).
2. In Vercel: **Add New → Project → Import** the repo. Framework is detected as Next.js — no settings needed.
3. Add your domain under **Settings → Domains**, then update `BRAND.url` in `src/data/products.ts` (used for SEO / Open Graph).

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — interactive hero, drinks teaser, experience, story teaser, promo, newsletter |
| `/drinks` | Full collection with category filters |
| `/drinks/[slug]` | One page per drink (`matcha-ember`, `caramel-flare`, `strawberry-blaze`, `mango-sunfire`, `mocha-smolder`) — size, quantity, add to cart, details, more drinks, prev/next |
| `/about` | Brand story, philosophy, experience, line-up |
| `/contact` | Contact details, socials and a message form (opens the visitor's email app, pre-filled) |
| `/checkout` | Full checkout page (demo — see below) |
| `/sitemap.xml`, `/robots.txt` | Generated automatically from the product list |

New drinks added to `src/data/products.ts` get their own page, sitemap entry and SEO metadata automatically.

### Page transitions
`src/context/TransitionContext.tsx` plays a two-panel curtain (flavour colour → char with the FS logo and page name)
on every internal navigation, then `src/app/template.tsx` animates the new page in. Use `TLink`
(`src/components/ui/TransitionLink.tsx`) instead of `next/link` for any new internal link so it gets the transition.
Visitors with "reduce motion" switched on get instant navigation.

## Where things live

| What | File |
| --- | --- |
| Drinks, prices (LKR), copy, colours, hero ingredient layout, categories | `src/data/products.ts` |
| Contact details, social links, brand description | `BRAND` in `src/data/products.ts` |
| Cup sizes and Large surcharge (+LKR 200) | `SIZES` in `src/data/products.ts` |
| Delivery fee shown at checkout (sample LKR 350) | `DELIVERY_FEE` in `src/components/shop/Checkout.tsx` |
| Colours, fonts, design tokens | `src/app/globals.css` (`@theme`) |
| Logo (FS monogram, wordmark, cup sticker) | `src/components/brand/Logo.tsx`, `src/app/icon.svg` |
| SEO title, description, Open Graph | `src/app/layout.tsx`, `public/og.jpg` |

### Components
`layout/Navbar` (incl. MobileNavigation) · `layout/PageHeader` · `layout/Footer` · `layout/ScrollDash` · `hero/HeroSection` (ProductShowcase) · `hero/ProductViewer` · `hero/ProductInformation` · `hero/FloatingIngredients` · `hero/FlavourSelector` · `collection/HomeDrinks` · `collection/DrinksHeader` · `collection/ProductCollection` (CategoryFilter, ProductCard) · `collection/DrinkTile` · `product/ProductPage` · `sections/*` (FeaturedExperience, BrandStory, About, Contact, Promotion, Newsletter, 404) · `shop/CartDrawer` · `shop/Checkout`

## Images

```
public/images/drinks/        5 cup renders — transparent WebP, 560×1000 canvas, cup base ~10px from bottom
public/images/ingredients/   floating ingredients — transparent WebP
public/images/lifestyle/     editorial photos — WebP
```

To replace a cup, keep the same canvas size and cup position so switching stays seamless. The FIRESTRAW sticker is added in code
(`BrandedCup`), so supply cups **without** a logo; adjust `labelTop` in `products.ts` if the cup body sits higher or lower.
After adding or replacing an image, update its size in `src/lib/imageSizes.ts`.

## Before going live — what still needs a backend

- **Checkout is a frontend demo.** It validates the form and calculates totals but sends no order and takes no payment
  (the confirmation screen says so). Connect an order API + a Sri Lankan payment gateway (e.g. PayHere) before taking real orders.
- **Newsletter** validates emails via `src/app/api/newsletter/route.ts` but does not store them yet. Add your email provider
  (Mailchimp, Brevo, Resend…) in that file, with the API key in Vercel → Settings → Environment Variables.
- Contact details and social links are samples — update `BRAND` when final.

## Accessibility & performance notes
- Respects `prefers-reduced-motion` (no autoplay, floating or parallax).
- Keyboard: arrow keys switch flavours in the hero; dialogs trap focus and close with Esc.
- Cart persists in `localStorage`.
- The page has no native scroll bar; `layout/ScrollDash` shows a small dash on the right edge only while scrolling.
- The footer is static (no entrance animations).
