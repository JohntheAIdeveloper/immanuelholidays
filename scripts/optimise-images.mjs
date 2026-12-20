import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

/**
 * Optimises raw property photographs placed in ./raw-photos into WebP files
 * under ./public/images/optimised (max 2400px on the long edge, quality 75).
 * Keep original camera files outside git.
 */
const INPUT_DIR = path.resolve(process.cwd(), "raw-photos");
const OUTPUT_DIR = path.resolve(process.cwd(), "public/images/optimised");

async function main() {
  try {
    await fs.access(INPUT_DIR);
  } catch {
    console.log(
      "No ./raw-photos directory found. Place owner photographs in ./raw-photos and rerun npm run images:optimise."
    );
    return;
  }

  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  const entries = await fs.readdir(INPUT_DIR);
  const supported = entries.filter((f) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(f));

  if (supported.length === 0) {
    console.log("No supported image files found in ./raw-photos.");
    return;
  }

  for (const file of supported) {
    const src = path.join(INPUT_DIR, file);
    const baseName = path.parse(file).name.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    const dest = path.join(OUTPUT_DIR, `${baseName}.webp`);

    const info = await sharp(src)
      .rotate()
      .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(dest);

    console.log(`${file} -> ${baseName}.webp (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
