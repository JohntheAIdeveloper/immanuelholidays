import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { siteConfig } from "../src/data/site";
import { rooms } from "../src/data/rooms";
import { facilities } from "../src/data/facilities";
import { galleryImages } from "../src/data/gallery";
import { experiences } from "../src/data/experiences";
import { homePageContent } from "../src/data/pages/home";
import { aboutPageContent } from "../src/data/pages/about";
import { contactPageContent } from "../src/data/pages/contact";
import { privacyPolicy } from "../src/data/legal/privacy-policy";
import { termsDocument } from "../src/data/legal/terms";
import { findPlaceholderPaths } from "../src/lib/placeholders";

const isStrict = process.env.CONTENT_STRICT === "1";
const publicDir = path.resolve(process.cwd(), "public");

const imageRefSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1, "alt text is required"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  caption: z.string().optional(),
});

const statusSchema = z.enum(["placeholder", "published"]);

const phoneSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  display: z.string().min(1),
  e164: z.string().regex(/^\+\d{8,15}$/, "Phone must be in E.164 format"),
  whatsapp: z.boolean(),
  primary: z.boolean().optional(),
});

const roomSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/, "Slug must be lowercase hyphenated"),
  name: z.string().min(1),
  summary: z.string().min(1),
  description: z.array(z.string().min(1)).min(1),
  capacity: z.object({
    adults: z.number().int().positive().nullable(),
    children: z.number().int().nonnegative().nullable(),
    maxGuests: z.number().int().positive().nullable(),
  }),
  bedConfiguration: z.string().nullable(),
  sizeSqFt: z.number().positive().nullable(),
  viewDescription: z.string().nullable(),
  facilityIds: z.array(z.string()),
  images: z.array(imageRefSchema),
  priceFrom: z
    .object({
      amountInr: z.number().positive(),
      unit: z.literal("night"),
    })
    .nullable(),
  featured: z.boolean(),
  order: z.number().int(),
  status: statusSchema,
});

const facilitySchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  scope: z.enum(["property", "room"]),
  description: z.string().nullable().optional(),
  status: statusSchema,
});

const gallerySchema = imageRefSchema.extend({
  id: z.string().min(1),
  category: z.string().min(1),
  roomId: z.string().optional(),
  order: z.number().int(),
  status: statusSchema,
});

const experienceSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  image: imageRefSchema.nullable(),
  distanceOrDuration: z.string().nullable(),
  category: z.enum(["on-property", "nearby", "seasonal"]),
  featured: z.boolean().optional(),
  order: z.number().int(),
  status: statusSchema,
});

const errors: string[] = [];

function checkUnique(values: string[], label: string) {
  const seen = new Set<string>();
  for (const val of values) {
    if (seen.has(val)) {
      errors.push(`Duplicate ${label}: "${val}"`);
    }
    seen.add(val);
  }
}

function checkImageExists(src: string, context: string) {
  if (!src.startsWith("/")) return;
  const fullPath = path.join(publicDir, src);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing image file for ${context}: ${src}`);
  }
}

// 1. Validate schemas
for (const p of siteConfig.phones) {
  const res = phoneSchema.safeParse(p);
  if (!res.success) errors.push(`siteConfig.phones[${p.id}]: ${res.error.message}`);
}

for (const room of rooms) {
  const res = roomSchema.safeParse(room);
  if (!res.success) errors.push(`rooms[${room.id}]: ${res.error.message}`);
  room.images.forEach((img, idx) => checkImageExists(img.src, `rooms[${room.id}].images[${idx}]`));
}

for (const fac of facilities) {
  const res = facilitySchema.safeParse(fac);
  if (!res.success) errors.push(`facilities[${fac.id}]: ${res.error.message}`);
}

for (const img of galleryImages) {
  const res = gallerySchema.safeParse(img);
  if (!res.success) errors.push(`galleryImages[${img.id}]: ${res.error.message}`);
  checkImageExists(img.src, `galleryImages[${img.id}]`);
}

for (const exp of experiences) {
  const res = experienceSchema.safeParse(exp);
  if (!res.success) errors.push(`experiences[${exp.id}]: ${res.error.message}`);
  if (exp.image) checkImageExists(exp.image.src, `experiences[${exp.id}].image`);
}

// 2. Check uniqueness
checkUnique(rooms.map((r) => r.id), "room id");
checkUnique(rooms.map((r) => r.slug), "room slug");
checkUnique(facilities.map((f) => f.id), "facility id");
checkUnique(galleryImages.map((g) => g.id), "gallery id");
checkUnique(experiences.map((e) => e.id), "experience id");
checkUnique(experiences.map((e) => e.slug), "experience slug");

// 3. Check page & site image references
if (siteConfig.logo) checkImageExists(siteConfig.logo.src, "siteConfig.logo");
if (siteConfig.defaultOgImage)
  checkImageExists(siteConfig.defaultOgImage.src, "siteConfig.defaultOgImage");
checkImageExists(homePageContent.hero.image.src, "home.hero.image");
checkImageExists(homePageContent.story.primaryImage.src, "home.story.primaryImage");
checkImageExists(homePageContent.story.secondaryImage.src, "home.story.secondaryImage");
checkImageExists(homePageContent.photoBreak.image.src, "home.photoBreak.image");
checkImageExists(homePageContent.location.mapImage.src, "home.location.mapImage");
checkImageExists(aboutPageContent.heroImage.src, "about.heroImage");
checkImageExists(aboutPageContent.story.image.src, "about.story.image");
checkImageExists(aboutPageContent.hosts.image.src, "about.hosts.image");
aboutPageContent.photoStrip.forEach((img, idx) =>
  checkImageExists(img.src, `about.photoStrip[${idx}]`)
);
checkImageExists(contactPageContent.mapImage.src, "contact.mapImage");

// 4. Placeholder & legal review check
const placeholderHits = [
  ...findPlaceholderPaths(siteConfig, "site.ts"),
  ...findPlaceholderPaths(rooms, "rooms.ts"),
  ...findPlaceholderPaths(facilities, "facilities.ts"),
  ...findPlaceholderPaths(galleryImages, "gallery.ts"),
  ...findPlaceholderPaths(experiences, "experiences.ts"),
  ...findPlaceholderPaths(homePageContent, "pages/home.ts"),
  ...findPlaceholderPaths(aboutPageContent, "pages/about.ts"),
  ...findPlaceholderPaths(contactPageContent, "pages/contact.ts"),
  ...findPlaceholderPaths(privacyPolicy, "legal/privacy-policy.ts"),
  ...findPlaceholderPaths(termsDocument, "legal/terms.ts"),
];

if (isStrict) {
  if (!privacyPolicy.reviewedBy) {
    errors.push("legal/privacy-policy.ts: reviewedBy must be non-null in CONTENT_STRICT mode.");
  }
  if (!termsDocument.reviewedBy) {
    errors.push("legal/terms.ts: reviewedBy must be non-null in CONTENT_STRICT mode.");
  }
  if (placeholderHits.length > 0) {
    errors.push(
      `Found ${placeholderHits.length} [TBD: ...] placeholder(s) in CONTENT_STRICT mode.`
    );
  }
}

if (errors.length > 0) {
  console.error("Content integrity check FAILED:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("OK: All schemas, unique ids/slugs, image files, and alt texts are valid.");
if (placeholderHits.length > 0) {
  console.warn(
    `WARNING: ${placeholderHits.length} [TBD: ...] placeholder token(s) remain (preview mode). Run npm run check:placeholders for details.`
  );
}
