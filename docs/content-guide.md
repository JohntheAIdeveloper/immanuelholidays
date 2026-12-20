# Owner Content Update Guide — Immanuel Holidays Stay

This guide explains how to update rooms, photographs, contact details, experiences and legal text **without touching React components**.

Every piece of business content lives in `src/data/`.

---

## 1. Updating Business Details & Contact Numbers

Edit `src/data/site.ts`:

- `name`: Business name (`Immanuel Holidays Stay`)
- `tagline`: Short tagline displayed on the homepage hero
- `address`: Street address line, landmark, locality, postal code
- `phones`: Both business contact numbers (label, display, E.164, `whatsapp` flag)
- `primaryWhatsAppE164`: Default number selected in the booking enquiry form
- `email`: Business email (or `null` to hide)
- `mapUrl`: Owner-supplied Google Maps link (or `null` until supplied)
- `coordinates`: `{ lat, lng }` for JSON-LD geo data (or `null`)
- `social`: Array of `{ platform, url }` (only add real profiles)
- `checkInTime`, `checkOutTime`, `receptionHours`: Replace `null` with verified times

---

## 2. Adding or Updating Rooms

Edit `src/data/rooms.ts`. Each room has:

- `id`: Stable identifier (never change once published — future DB primary key)
- `slug`: URL path (`/rooms/<slug>`, lowercase with hyphens)
- `name`: Display name
- `summary`: 1–2 sentence summary used on cards and SEO descriptions
- `description`: Array of paragraphs shown on the room detail page
- `capacity`: `{ adults, children, maxGuests }` (`null` hides the field)
- `bedConfiguration`, `sizeSqFt`, `viewDescription`: Set to `null` if unknown
- `facilityIds`: IDs referencing `src/data/facilities.ts`
- `images`: Array of `{ src, alt, width, height, caption }`
- `priceFrom`: `{ amountInr: 4500, unit: "night" }` or `null` for **"Rates and availability on request"**
- `featured`: `true` to include in the homepage preview (max 3)
- `order`: Display sort order
- `status`: Change from `"placeholder"` to `"published"` once owner-verified

---

## 3. Replacing Placeholder Photographs

1. Place your original high-resolution photographs in a local `./raw-photos/` folder (ignored by git so raw originals are never committed).
2. Run:
   ```bash
   npm run images:optimise
   ```
   This converts photos to WebP, resized to max 2400 px on the long edge, into `public/images/optimised/`.
3. Move the optimised images into:
   - `public/images/rooms/<slug>/01.webp`, `02.webp`, ...
   - `public/images/gallery/...`
4. Update the matching `src`, `alt`, `width`, `height`, and `caption` entries in:
   - `src/data/rooms.ts`
   - `src/data/gallery.ts`
   - `src/data/experiences.ts`
   - `src/data/pages/home.ts`, `about.ts`, `contact.ts`

Every `<img>` must have meaningful `alt` text describing the actual photograph.

---

## 4. Checking Content Before Production Launch

Run:

```bash
npm run check:placeholders   # Lists every remaining [TBD: ...] token
npm run check:content        # Validates schemas, unique ids/slugs, image files & alt text
```

For production launch, run the strict gate:

```bash
# PowerShell
$env:CONTENT_STRICT="1"; npm run check:content

# macOS / Linux / CI
CONTENT_STRICT=1 npm run check:content
```

This fails if any `[TBD: ...]` token remains or if legal pages still have `reviewedBy: null`.

---

## 5. WhatsApp Operating Tips

- Enquiries arrive as ordinary WhatsApp messages — no database stores them.
- Save a quick-reply template in WhatsApp Business for sharing availability and rates.
- Use WhatsApp Business labels (`New enquiry`, `Quoted`, `Confirmed`) to track enquiries until a future booking backend is added.

---

## 6. Deploying Updates

After editing files in `src/data/`:

1. Run `npm run check:content`, `npm run lint`, `npm run typecheck`, and `npm run build`.
2. Commit your changes to a branch and open a Pull Request on GitHub.
3. Inspect the automatic Vercel Preview URL on a phone.
4. Merge to `main` to deploy to production (or roll back in one click from the Vercel Dashboard).
