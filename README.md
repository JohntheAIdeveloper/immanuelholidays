# Immanuel Holidays Stay

Static Next.js (App Router) website for **Immanuel Holidays Stay** in Vagamon, Idukki, Kerala – 685503, India.

## Features

- **Calm mountain-lodge design system**: Cormorant Garamond + DM Sans (self-hosted via `next/font/google`), Tailwind CSS v4 tokens, Lucide React iconography, and subtle Framer Motion reveals respecting reduced motion.
- **Real property photography & Vagamon scenery**: Evening exterior facade photograph and entrance detail crop, paired with clearly captioned Vagamon destination scenery and a topographic location card.
- **Confirmed amenities**: Parking, Hot water, Wi-Fi, TV, Drinking water, and Towels.
- **Direct contact**: Click-to-call and direct WhatsApp links for both `+91 96056 05747` and `+91 76077 82551`, plus the direct Google Maps location pin (`https://maps.app.goo.gl/5CbwgjvBGp7GFWMJ7`).
- **Filterable gallery & accessible lightbox**: Category tabs (`All`, `Property`, `Vagamon`) and a focus-trapped modal lightbox with keyboard and touch-swipe navigation.
- **SEO & Accessibility**: Per-page metadata, canonical URLs, Open Graph image, `sitemap.xml`, `robots.txt`, `LodgingBusiness` JSON-LD, security headers, and WCAG 2.2 AA compliance verified with `@axe-core/playwright`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Homepage (Hero, Amenities, The Stay, Vagamon panorama, Experiences, Gallery strip, Location & Google Maps, Contact CTA) |
| `/about` | Story, personal hospitality, values and photo strip |
| `/gallery` | Filterable photo gallery with accessible lightbox |
| `/experiences` | Vagamon attractions and seasonal guidance |
| `/contact` | Dual phone/WhatsApp blocks, clickable Google Maps card, arrival notes and directions |
| `/privacy-policy` | Privacy policy for a static informational website |
| `/terms-and-conditions` | Terms & conditions |
| `/sitemap.xml` | Generated sitemap |
| `/robots.txt` | Crawler rules |

## Tech Stack

- **Next.js 16.5.3** (App Router, Turbopack, static generation)
- **TypeScript** (`strict: true`)
- **Tailwind CSS v4**
- **Lucide React**
- **Framer Motion** (`LazyMotion`)
- **Zod** (content schema validation)
- **Sharp** (image optimisation)
- **Playwright** + **`@axe-core/playwright`** + **Vitest**

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run lint                # ESLint
npm run typecheck           # TypeScript strict check
npm run check:content       # Validate schemas, unique ids/slugs, images & alt text
npm run build               # Production build
npm run start               # Serve production build
npm run test                # Vitest unit tests
npm run test:e2e            # Playwright E2E + responsive + axe-core checks
```

## Updating Content & Photos

All business copy, contact numbers, amenities, gallery images, and policies live in `src/data/` and are accessed through `src/lib/data/`. See [`docs/content-guide.md`](./docs/content-guide.md) for details.

## Deployment (Vercel)

1. Push this repository to GitHub (`main`).
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**, Build Command: `npm run build`).
3. Set environment variables:
   - `NEXT_PUBLIC_SITE_URL` = your live domain URL
   - `NEXT_PUBLIC_ENV` = `production` (enables search engine indexing)
   - `CONTENT_STRICT` = `1`
