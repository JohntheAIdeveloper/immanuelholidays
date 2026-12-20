import { siteConfig } from "../src/data/site";
import { navigationConfig } from "../src/data/navigation";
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

const sources: Record<string, unknown> = {
  "site.ts": siteConfig,
  "navigation.ts": navigationConfig,
  "rooms.ts": rooms,
  "facilities.ts": facilities,
  "gallery.ts": galleryImages,
  "experiences.ts": experiences,
  "pages/home.ts": homePageContent,
  "pages/about.ts": aboutPageContent,
  "pages/contact.ts": contactPageContent,
  "legal/privacy-policy.ts": privacyPolicy,
  "legal/terms.ts": termsDocument,
};

let totalHits = 0;

for (const [file, data] of Object.entries(sources)) {
  const hits = findPlaceholderPaths(data, file);
  if (hits.length > 0) {
    totalHits += hits.length;
    console.log(`\n${file} (${hits.length} placeholder${hits.length === 1 ? "" : "s"}):`);
    for (const hit of hits) {
      console.log(`  - ${hit.path}: ${hit.value}`);
    }
  }
}

if (totalHits === 0) {
  console.log("OK: No [TBD: ...] placeholder tokens remain in src/data.");
  process.exit(0);
}

const msg = `\nFound ${totalHits} [TBD: ...] placeholder token(s) across src/data.`;
if (isStrict) {
  console.error(`ERROR (CONTENT_STRICT=1):${msg}`);
  process.exit(1);
} else {
  console.warn(`WARNING (preview mode):${msg}`);
  console.warn("Set CONTENT_STRICT=1 to fail the build when placeholders remain.");
  process.exit(0);
}
