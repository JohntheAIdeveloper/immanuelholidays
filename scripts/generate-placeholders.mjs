import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "public/images/placeholders");
const BRAND_DIR = path.resolve(process.cwd(), "public/images/brand");

/**
 * Palette-matched neutral architectural placeholder assets.
 * These are intentionally NOT stock hotel photos — they mark exact photo slots
 * until real, owner-supplied photographs of Immanuel Holidays Stay are provided.
 */
const ASSETS = [
  {
    file: "hero-main.png",
    width: 1920,
    height: 1080,
    bg: "#263B31",
    contour: "#3A5447",
    accent: "#C8A77E",
    text: "#FAF7F0",
    muted: "#D8CFC0",
    tag: "HERO IMAGE SLOT",
    label: "Photo - [TBD: property exterior or Vagamon ridge view]",
    dark: true,
  },
  {
    file: "photo-break.png",
    width: 1920,
    height: 900,
    bg: "#1F352B",
    contour: "#334E41",
    accent: "#C8A77E",
    text: "#FAF7F0",
    muted: "#D2C9BA",
    tag: "EDITORIAL PANORAMA SLOT",
    label: "Photo - [TBD: misty morning or wide landscape view]",
    dark: true,
  },
  {
    file: "about-hero.png",
    width: 1920,
    height: 900,
    bg: "#233A30",
    contour: "#385346",
    accent: "#C8A77E",
    text: "#FAF7F0",
    muted: "#D2C9BA",
    tag: "ABOUT HERO SLOT",
    label: "Photo - [TBD: Immanuel Holidays Stay grounds]",
    dark: true,
  },
  {
    file: "story-tall.png",
    width: 960,
    height: 1200,
    bg: "#E9DFCB",
    contour: "#D6C8AE",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "PORTRAIT 4:5",
    label: "Photo - [TBD: main architecture or veranda]",
  },
  {
    file: "story-small.png",
    width: 900,
    height: 900,
    bg: "#E5DAC4",
    contour: "#D2C4A8",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "SQUARE DETAIL",
    label: "Photo - [TBD: garden or interior detail]",
  },
  {
    file: "room-1-main.png",
    width: 1200,
    height: 900,
    bg: "#E9DFCB",
    contour: "#D5C7AC",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "ROOM CATEGORY 1",
    label: "Photo - [TBD: primary room view]",
  },
  {
    file: "room-1-detail.png",
    width: 1200,
    height: 900,
    bg: "#E3D8C2",
    contour: "#CFC0A3",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "ROOM CATEGORY 1 DETAIL",
    label: "Photo - [TBD: interior / bathroom / balcony]",
  },
  {
    file: "room-2-main.png",
    width: 1200,
    height: 900,
    bg: "#E6DCC8",
    contour: "#D3C5AA",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "ROOM CATEGORY 2",
    label: "Photo - [TBD: primary room view]",
  },
  {
    file: "room-2-detail.png",
    width: 1200,
    height: 900,
    bg: "#E0D5BE",
    contour: "#CCBFA2",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "ROOM CATEGORY 2 DETAIL",
    label: "Photo - [TBD: interior / window view]",
  },
  {
    file: "room-3-main.png",
    width: 1200,
    height: 900,
    bg: "#E8DEC9",
    contour: "#D4C6AA",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "ROOM CATEGORY 3",
    label: "Photo - [TBD: primary room view]",
  },
  {
    file: "exp-01.png",
    width: 1200,
    height: 900,
    bg: "#E7DDC8",
    contour: "#D1C3A7",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "FEATURED EXPERIENCE",
    label: "Photo - [TBD: on-property highlight]",
  },
  {
    file: "exp-02.png",
    width: 1200,
    height: 900,
    bg: "#E4DAC5",
    contour: "#CFC0A3",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "NEARBY ATTRACTION 1",
    label: "Photo - [TBD: Vagamon viewpoint or trail]",
  },
  {
    file: "exp-03.png",
    width: 1200,
    height: 900,
    bg: "#E2D7C0",
    contour: "#CEBFA2",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "NEARBY ATTRACTION 2",
    label: "Photo - [TBD: Vagamon meadow or pine forest]",
  },
  {
    file: "gallery-01.png",
    width: 1200,
    height: 900,
    bg: "#EAE0CC",
    contour: "#D5C8AD",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "GALLERY · PROPERTY",
    label: "Photo - [TBD: exterior facade]",
  },
  {
    file: "gallery-02.png",
    width: 1200,
    height: 900,
    bg: "#E5DAC4",
    contour: "#D0C2A5",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "GALLERY · COMMON SPACE",
    label: "Photo - [TBD: lounge or dining area]",
  },
  {
    file: "gallery-03.png",
    width: 960,
    height: 1200,
    bg: "#E8DECA",
    contour: "#D4C6AA",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "GALLERY · GROUNDS",
    label: "Photo - [TBD: garden or walkway]",
  },
  {
    file: "gallery-04.png",
    width: 1200,
    height: 800,
    bg: "#E1D7C2",
    contour: "#CDC0A5",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "GALLERY · SURROUNDINGS",
    label: "Photo - [TBD: Vagamon hills and mist]",
  },
  {
    file: "gallery-05.png",
    width: 1200,
    height: 900,
    bg: "#E6DBC7",
    contour: "#D2C4A9",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "GALLERY · VIEW",
    label: "Photo - [TBD: balcony or valley view]",
  },
  {
    file: "gallery-06.png",
    width: 960,
    height: 1200,
    bg: "#E0D6C0",
    contour: "#CBBEA1",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "GALLERY · EVENING",
    label: "Photo - [TBD: evening lighting and courtyard]",
  },
  {
    file: "about-hosts.png",
    width: 1200,
    height: 900,
    bg: "#E6DBC6",
    contour: "#D2C3A7",
    accent: "#8A5A2B",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "HOSTS / WELCOME",
    label: "Photo - [TBD: hosts or reception desk]",
  },
  {
    file: "location-map.png",
    width: 1200,
    height: 900,
    bg: "#ECE4D3",
    contour: "#D2C5AA",
    accent: "#1F3A2E",
    text: "#1F3A2E",
    muted: "#5B6659",
    tag: "VAGAMON · IDUKKI · 685503",
    label: "Map - [TBD: owner-supplied Google Maps link]",
    map: true,
  },
  {
    file: "og-default.png",
    width: 1200,
    height: 630,
    bg: "#1F3A2E",
    contour: "#304F40",
    accent: "#C8A77E",
    text: "#FAF7F0",
    muted: "#D5CCC0",
    tag: "VAGAMON, IDUKKI, KERALA",
    label: "Immanuel Holidays Stay",
    brand: true,
  },
];

function escapeXml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildSvg(asset) {
  const { width, height, bg, contour, accent, text, muted, tag, label, dark, brand, map } = asset;
  const cx = width / 2;
  const cy = height / 2;
  const fontSizeTag = Math.max(14, Math.round(Math.min(width, height) * 0.02));
  const fontSizeMain = brand
    ? 64
    : Math.max(18, Math.round(Math.min(width, height) * 0.028));
  const inset = Math.round(Math.min(width, height) * 0.045);

  const terrain = map
    ? `
      <g stroke="${contour}" fill="none" stroke-width="1.5" opacity="0.9">
        <path d="M-40 ${height * 0.25} Q ${width * 0.25} ${height * 0.15}, ${width * 0.55} ${height * 0.35} T ${width + 40} ${height * 0.28}" />
        <path d="M-40 ${height * 0.45} Q ${width * 0.3} ${height * 0.3}, ${width * 0.6} ${height * 0.52} T ${width + 40} ${height * 0.44}" />
        <path d="M-40 ${height * 0.68} Q ${width * 0.35} ${height * 0.56}, ${width * 0.68} ${height * 0.72} T ${width + 40} ${height * 0.64}" />
        <circle cx="${cx}" cy="${cy - 40}" r="180" stroke-dasharray="6 8" />
        <circle cx="${cx}" cy="${cy - 40}" r="110" />
        <line x1="${width * 0.15}" y1="0" x2="${width * 0.15}" y2="${height}" opacity="0.35" />
        <line x1="${width * 0.5}" y1="0" x2="${width * 0.5}" y2="${height}" opacity="0.35" />
        <line x1="${width * 0.85}" y1="0" x2="${width * 0.85}" y2="${height}" opacity="0.35" />
      </g>
      <circle cx="${cx}" cy="${cy - 40}" r="10" fill="${accent}" />
      <circle cx="${cx}" cy="${cy - 40}" r="22" fill="none" stroke="${accent}" stroke-width="2" />
    `
    : `
      <g stroke="${contour}" fill="none" stroke-width="${dark ? 1.5 : 1.25}" opacity="${dark ? 0.55 : 0.75}">
        <path d="M-60 ${height * 0.76} Q ${width * 0.2} ${height * 0.56}, ${width * 0.48} ${height * 0.7} T ${width + 60} ${height * 0.62}" />
        <path d="M-60 ${height * 0.84} Q ${width * 0.28} ${height * 0.66}, ${width * 0.58} ${height * 0.78} T ${width + 60} ${height * 0.71}" />
        <path d="M-60 ${height * 0.92} Q ${width * 0.35} ${height * 0.78}, ${width * 0.68} ${height * 0.87} T ${width + 60} ${height * 0.81}" />
      </g>
    `;

  const showCenterText = !asset.file.startsWith("hero-") && !asset.file.startsWith("about-hero") && !asset.file.startsWith("photo-break");

  const labelBlock = brand
    ? `
      <text x="${cx}" y="${cy - 48}" text-anchor="middle" fill="${accent}" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="600" letter-spacing="4">${escapeXml(tag)}</text>
      <text x="${cx}" y="${cy + 18}" text-anchor="middle" fill="${text}" font-family="Georgia, serif" font-size="${fontSizeMain}" font-weight="500">${escapeXml(label)}</text>
      <text x="${cx}" y="${cy + 66}" text-anchor="middle" fill="${muted}" font-family="system-ui, -apple-system, sans-serif" font-size="22">Holiday stay · +91 96056 05747 · +91 76077 82551</text>
    `
    : showCenterText
      ? `
      <text x="${cx}" y="${map ? cy + 36 : cy - fontSizeTag * 0.5}" text-anchor="middle" fill="${accent}" font-family="system-ui, -apple-system, sans-serif" font-size="${fontSizeTag}" font-weight="600" letter-spacing="3.5">${escapeXml(tag)}</text>
      <text x="${cx}" y="${map ? cy + 72 : cy + fontSizeMain * 1.15}" text-anchor="middle" fill="${muted}" font-family="Georgia, serif" font-size="${fontSizeMain}" font-style="italic">${escapeXml(label)}</text>
    `
      : `
      <text x="${width - inset - 16}" y="${height - inset - 16}" text-anchor="end" fill="${muted}" opacity="0.7" font-family="system-ui, -apple-system, sans-serif" font-size="14" letter-spacing="2">${escapeXml(tag)} · ${escapeXml(label)}</text>
    `;

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="${width}" height="${height}" fill="${bg}" />
      ${terrain}
      <rect x="${inset}" y="${inset}" width="${width - inset * 2}" height="${height - inset * 2}" fill="none" stroke="${contour}" stroke-width="1" opacity="${dark ? 0.55 : 0.9}" />
      ${labelBlock}
    </svg>
  `;
}

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(BRAND_DIR, { recursive: true });

  for (const asset of ASSETS) {
    const svg = Buffer.from(buildSvg(asset));
    const dest = path.join(OUT_DIR, asset.file);
    await sharp(svg).png({ compressionLevel: 9, palette: true }).toFile(dest);
  }

  // Minimal geometric logo mark (SVG)
  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
  <rect x="2" y="2" width="36" height="36" rx="2" stroke="#1F3A2E" stroke-width="1.5"/>
  <path d="M8 28L16.5 16L22 23.5L26 18L32 28" stroke="#1F3A2E" stroke-width="1.5" stroke-linejoin="round"/>
  <circle cx="27" cy="12" r="2.2" fill="#8A5A2B"/>
</svg>
`;
  await fs.writeFile(path.join(BRAND_DIR, "logo.svg"), logoSvg, "utf8");
  console.log(`Generated ${ASSETS.length} placeholder PNGs and brand/logo.svg`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
