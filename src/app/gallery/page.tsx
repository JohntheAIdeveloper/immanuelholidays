import type { Metadata } from "next";
import { getGalleryCategories, getGalleryImages, getSite } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBand } from "@/components/sections/CtaBand";

export const dynamic = "error";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return buildPageMetadata({
    title: "Photo Gallery",
    description:
      "Photos of Immanuel Holidays Stay, rooms and surroundings in Vagamon, Idukki, Kerala.",
    path: "/gallery",
    image: site.defaultOgImage,
  });
}

export default async function GalleryPage() {
  const [site, images, categories] = await Promise.all([
    getSite(),
    getGalleryImages(),
    getGalleryCategories(),
  ]);
  const primaryPhone = site.phones.find((p) => p.primary) ?? site.phones[0]!;

  return (
    <>
      <Section tone="paper" spacing="compact" className="pt-28 md:pt-36">
        <Container>
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="GALLERY"
              title="Photographs of the stay"
              lede="Browse scenes from Immanuel Holidays Stay and Vagamon. Select any photograph to view it full screen."
              as="h1"
            />
          </div>

          <div className="mt-12">
            <GalleryGrid images={images} categories={categories} />
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="VISIT VAGAMON"
        heading="Get in touch with us"
        body="Call or message Immanuel Holidays Stay directly on WhatsApp for stay details and directions."
        primaryLabel="Chat on WhatsApp"
        primaryWhatsAppE164={site.primaryWhatsAppE164}
        secondaryLabel="Call us"
        primaryPhoneE164={primaryPhone.e164}
        primaryPhoneDisplay={primaryPhone.display}
      />
    </>
  );
}
