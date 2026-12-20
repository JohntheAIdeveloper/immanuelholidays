import type { Metadata } from "next";
import { getAboutContent, getSite } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { StoryBlock } from "@/components/sections/StoryBlock";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/motion/Reveal";

export const dynamic = "error";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return buildPageMetadata({
    title: "About Us",
    description:
      "Learn about Immanuel Holidays Stay in Vagamon, Idukki, Kerala, our hosts and our approach to hospitality.",
    path: "/about",
    image: site.defaultOgImage,
  });
}

export default async function AboutPage() {
  const [site, about] = await Promise.all([getSite(), getAboutContent()]);

  return (
    <>
      <Section tone="paper" spacing="none" className="pt-28 pb-12 md:pt-36 md:pb-16">
        <Container>
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow={about.eyebrow}
              title={about.heading}
              lede={about.lede}
              as="h1"
            />
          </div>
          <div className="mt-10 md:mt-14">
            <ResponsiveImage
              image={about.heroImage}
              sizes="100vw"
              priority
              aspectClass="aspect-[16/9] md:aspect-[21/9]"
            />
          </div>
        </Container>
      </Section>

      <StoryBlock
        eyebrow={about.story.eyebrow}
        heading={about.story.heading}
        paragraphs={about.story.paragraphs}
        primaryImage={about.story.image}
        tone="beige"
      />

      <StoryBlock
        eyebrow={about.hosts.eyebrow}
        heading={about.hosts.heading}
        paragraphs={about.hosts.paragraphs}
        primaryImage={about.hosts.image}
        tone="paper"
        flip
      />

      <Section tone="beige">
        <Container size="wide">
          <Reveal className="flex flex-col gap-10">
            <SectionHeading
              eyebrow={about.values.eyebrow}
              title={about.values.heading}
            />
            <div className="grid grid-cols-1 gap-8 border-t border-beige-300 pt-8 md:grid-cols-3">
              {about.values.items.map((item) => (
                <div key={item.id} className="flex flex-col gap-3">
                  <h3 className="font-display text-2xl font-medium text-forest-700">
                    <PlaceholderText text={item.title} />
                  </h3>
                  <p className="text-sm leading-relaxed text-ink/85">
                    <PlaceholderText text={item.description} />
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      {about.photoStrip.length > 0 ? (
        <Section tone="paper" spacing="compact">
          <Container>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {about.photoStrip.map((img, idx) => (
                <ResponsiveImage
                  key={`${img.src}-${idx}`}
                  image={img}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  aspectClass="aspect-[4/3]"
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        eyebrow={about.closingCta.eyebrow}
        heading={about.closingCta.heading}
        body={about.closingCta.body}
        primaryLabel={about.closingCta.primaryLabel}
        primaryWhatsAppE164={site.primaryWhatsAppE164}
        secondaryLabel={about.closingCta.secondaryLabel}
        secondaryHref="/contact"
      />
    </>
  );
}
