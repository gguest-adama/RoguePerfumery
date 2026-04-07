# Rogue Perfumery — Headless Frontend

Luxury headless e-commerce for [Rogue Perfumery](https://rogueperfumery.com). Next.js 16 + Shopify Storefront API + Sanity CMS. Built by [Adama](https://adama.studio).

---

## Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router, TypeScript) |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Animation | GSAP (ScrollTrigger, SplitText) + Lenis |
| Commerce | Shopify Storefront API (GraphQL) |
| CMS | Sanity v3 |
| Cart state | Zustand + localStorage |
| Hosting | Vercel Pro |
| CDN/DDoS | Cloudflare |

---

## Getting Started

### 1. Clone and install

```bash
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` — e.g. `your-store.myshopify.com`
- `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` — from Shopify → Settings → Apps → Storefront API
- `NEXT_PUBLIC_SANITY_PROJECT_ID` — from [sanity.io/manage](https://sanity.io/manage)
- `NEXT_PUBLIC_SANITY_DATASET` — usually `production`
- `SANITY_API_TOKEN` — optional, needed for server-side writes

### 3. Dev server

```bash
npm run dev
```

### 4. Production build

```bash
npm run build
npm start
```

---

## Fonts

Self-hosted fonts go in `/public/fonts/`. The project expects:

**Display (Cormorant Garamond):**
- `CormorantGaramond-Light.woff2`
- `CormorantGaramond-Regular.woff2`
- `CormorantGaramond-Medium.woff2`
- `CormorantGaramond-SemiBold.woff2`
- `CormorantGaramond-LightItalic.woff2`
- `CormorantGaramond-Italic.woff2`

**UI (Inter):**
- `Inter-Light.woff2`
- `Inter-Regular.woff2`
- `Inter-Medium.woff2`

Download Cormorant Garamond from [Google Fonts](https://fonts.google.com/specimen/Cormorant+Garamond) and Inter from [rsms.me/inter](https://rsms.me/inter/).

> Until fonts are placed in `/public/fonts/`, the browser will fall back to Georgia (display) and Helvetica Neue (UI).

---

## Grain Texture

A subtle film grain overlay is used throughout the site. Add a 200×200 PNG grain texture as `/public/images/grain.png`.

Free generators: [grainy-gradients.vercel.app](https://grainy-gradients.vercel.app/) or any image editor with a Noise filter.

---

## Shopify Setup

### Storefront API

1. In Shopify admin → Settings → Apps and sales channels → Develop apps
2. Create a new app, enable Storefront API access
3. Grant permissions: `unauthenticated_read_product_listings`, `unauthenticated_read_collection_listings`, `unauthenticated_write_checkouts`, `unauthenticated_read_checkouts`, `unauthenticated_read_customer_tags`
4. Copy the Storefront API access token to `.env.local`

### Collections required

The site maps to these Shopify collection handles:
- `current-collection` — main active products
- `vault` — discontinued batches
- `reserve` — Reserve Collection (Spring 2026)
- `discovery-sets` — sample sets
- `bundles` — bundle products

### Metafields (namespace: `rogue`)

| Key | Type | Values |
|-----|------|--------|
| `olfactory_profile` | String | e.g. `"Aromatic \| Mossy \| Green"` |
| `notes_top` | String | Top notes description |
| `notes_heart` | String | Heart notes description |
| `notes_base` | String | Base notes description |
| `short_descriptor` | String | 1-2 sentence poetic description |
| `batch_info` | String | Batch identifier/info |
| `production_status` | String | `active` / `limited` / `final_bottles` / `archived` |
| `collection_tier` | String | `current` / `vault` / `reserve` |

---

## Sanity CMS Setup

1. Create a project at [sanity.io/manage](https://sanity.io/manage)
2. Add credentials to `.env.local`
3. Visit `/studio` in the dev server to access Sanity Studio

### Content types

- **Homepage Hero** — headline, subheading, CTA, image
- **Brand Statement** — manifesto quote, attribution
- **About Page** — Manuel's story, portrait, philosophy sections
- **Journal Posts** — blog with categories, featured images, body (Portable Text)
- **Retailers** — name, URL, city, country, logo
- **Announcement Banner** — top-of-page message with optional link

---

## Reserve Collection

The Reserve Collection page (`/reserve`) is in pre-launch state. To toggle it live:

```typescript
// app/reserve/page.tsx
const IS_LIVE = true // Change this to true when ready
```

---

## Bundle Analysis

```bash
ANALYZE=true npm run build
```

---

## Deployment

### Vercel

1. Connect the GitHub repo to Vercel
2. Set all environment variables in Vercel dashboard
3. Deploy — build command is `npm run build`

### Cloudflare

- Set DNS to proxy through Cloudflare
- Configure Page Rules: bypass cache for `/cart*`, `/checkout*`, `/api/*`
- Long TTL for `/_next/static/*`

---

## Project Structure

```
app/                    Next.js App Router pages
components/
  animations/           Lenis, SplitReveal, ScrollFade
  layout/               Header, NavOverlay, CartDrawer, Footer
  product/              ProductCard, ProductGrid, ProductDetail, etc.
  sections/             Homepage sections (Hero, VaultTeaser, etc.)
  ui/                   Button, Badge, Accordion, GrainOverlay
lib/
  shopify/              Storefront API client, queries, types
  sanity/               Sanity client, GROQ queries
  store/                Zustand cart store
sanity/
  schemaTypes/          Content schemas
  sanity.config.ts      Studio configuration
public/
  fonts/                Self-hosted fonts (add here)
  images/               grain.png (add here)
styles/
  globals.css           Tailwind v4 + CSS custom properties
```

---

## Todo / Next Phases

- [ ] Font files — download and place in `/public/fonts/`
- [ ] Grain texture — add `/public/images/grain.png`
- [ ] Shopify credentials — connect real store
- [ ] Sanity project — create and connect
- [ ] Hero image — provide product/mood photography
- [ ] Manuel portrait — for About page and MeetThePerfumer section
- [ ] Reviews integration — Okendo or Judge.me widget on PDP
- [ ] GSAP plugin license — register `SplitText` with GSAP account
- [ ] Vault page transition — curtain wipe animation (phase 2)
- [ ] React Three Fiber hero scene (optional, phase 2)
- [ ] Shopify predictive search — connect to real store for live results
- [ ] Portable Text rendering — install `@portabletext/react` for Journal posts
- [ ] Announcement banner — create first banner in Sanity Studio
- [ ] Performance audit — Lighthouse, Core Web Vitals
- [ ] Accessibility audit — keyboard nav, screen reader
