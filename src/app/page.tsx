import type { Metadata } from "next";
import {
  getExperiences,
  getFacilities,
  getGalleryImages,
  getHomeContent,
  getSite,
} from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Hero } from "@/components/sections/Hero";
import { StoryBlock } from "@/components/sections/StoryBlock";
import { PhotoBreak } from "@/components/sections/PhotoBreak";
import { ExperiencesPreview } from "@/components/sections/ExperiencesPreview";
import { FacilitiesList } from "@/components/sections/FacilitiesList";
import { GalleryStrip } from "@/components/sections/GalleryStrip";
import { LocationBlock } from "@/components/sections/LocationBlock";
import { CtaBand } from "@/components/sections/CtaBand";

export const dynamic = "error";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return buildPageMetadata({
    title: "Immanuel Holidays Stay, Vagamon, Kerala",
    absoluteTitle: true,
    description:
      "Holiday stay in Vagamon, Idukki, Kerala featuring parking, hot water, Wi-Fi, TV, drinking water and towels. Call or message us on WhatsApp.",
    path: "/",
    image: site.defaultOgImage,
  });
}

export default async function HomePage() {
  const [site, content, experiences, propertyFacilities, gallery] =
    await Promise.all([
      getSite(),
      getHomeContent(),
      getExperiences(),
      getFacilities("property"),
      getGalleryImages(),
    ]);

  const primaryPhone = site.phones.find((p) => p.primary) ?? site.phones[0]!;

  return (
    <>
      <Hero
        hero={content.hero}
        primaryWhatsAppE164={site.primaryWhatsAppE164}
      />

      <FacilitiesList
        eyebrow={content.facilities.eyebrow}
        heading={content.facilities.heading}
        note={content.facilities.note}
        facilities={propertyFacilities}
        tone="beige"
      />

      <StoryBlock
        eyebrow={content.story.eyebrow}
        heading={content.story.heading}
        paragraphs={content.story.paragraphs}
        primaryImage={content.story.primaryImage}
        secondaryImage={content.story.secondaryImage}
        linkLabel={content.story.linkLabel}
        linkHref={content.story.linkHref}
        tone="paper"
      />

      <PhotoBreak photoBreak={content.photoBreak} />

      <ExperiencesPreview
        copy={content.experiencesPreview}
        experiences={experiences}
      />

      <GalleryStrip
        eyebrow={content.galleryStrip.eyebrow}
        heading={content.galleryStrip.heading}
        viewAllLabel={content.galleryStrip.viewAllLabel}
        images={gallery}
        tone="beige"
      />

      <LocationBlock
        location={content.location}
        site={site}
        tone="paper"
      />

      <CtaBand
        eyebrow={content.closingCta.eyebrow}
        heading={content.closingCta.heading}
        body={content.closingCta.body}
        primaryLabel={content.closingCta.primaryLabel}
        secondaryLabel={content.closingCta.secondaryLabel}
        primaryWhatsAppE164={site.primaryWhatsAppE164}
        primaryPhoneE164={primaryPhone.e164}
        primaryPhoneDisplay={primaryPhone.display}
      />
    </>
  );
}
