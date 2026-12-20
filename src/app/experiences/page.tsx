import type { Metadata } from "next";
import { getExperiences, getSite } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/motion/Reveal";

export const dynamic = "error";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return buildPageMetadata({
    title: "Experiences & Attractions in Vagamon",
    description:
      "On-property experiences and owner-verified nearby attractions around Immanuel Holidays Stay in Vagamon, Idukki, Kerala.",
    path: "/experiences",
    image: site.defaultOgImage,
  });
}

export default async function ExperiencesPage() {
  const [site, experiences] = await Promise.all([getSite(), getExperiences()]);
  const primaryPhone = site.phones.find((p) => p.primary) ?? site.phones[0]!;

  const featured = experiences.find((e) => e.featured) ?? experiences[0];
  const rest = featured
    ? experiences.filter((e) => e.id !== featured.id)
    : experiences;
  const seasonal = experiences.filter((e) => e.category === "seasonal");

  return (
    <>
      <Section tone="paper" spacing="compact" className="pt-28 md:pt-36">
        <Container>
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="EXPERIENCES & ATTRACTIONS"
              title="Explore Vagamon at your own pace"
              lede="Discover misty meadows, towering pine groves and quiet hilltops around Immanuel Holidays Stay—ask us directly for directions and local tips."
              as="h1"
            />
          </div>
        </Container>
      </Section>

      {featured ? (
        <Section tone="beige" spacing="compact">
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                {featured.image ? (
                  <ResponsiveImage
                    image={featured.image}
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    priority
                    aspectClass="aspect-[4/3]"
                  />
                ) : null}
              </div>
              <div className="flex flex-col gap-4 lg:col-span-5">
                <p className="type-eyebrow text-brass-600">{featured.category}</p>
                <h2 className="type-h2 text-forest-700">
                  <PlaceholderText text={featured.title} />
                </h2>
                <p className="leading-relaxed text-ink/90">
                  <PlaceholderText text={featured.summary} />
                </p>
                {featured.distanceOrDuration ? (
                  <p className="text-sm font-medium text-mist">
                    {featured.distanceOrDuration}
                  </p>
                ) : null}
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      {rest.length > 0 ? (
        <Section tone="paper">
          <Container>
            <Reveal className="flex flex-col gap-10">
              <SectionHeading
                eyebrow="NEARBY & ON PROPERTY"
                title="Places and moments"
              />
              <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((item) => (
                  <article key={item.id} className="flex flex-col gap-4">
                    {item.image ? (
                      <ResponsiveImage
                        image={item.image}
                        sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
                        aspectClass="aspect-[4/3]"
                      />
                    ) : null}
                    <p className="type-eyebrow text-brass-600">
                      {item.category}
                    </p>
                    <h3 className="type-h3 text-forest-700">
                      <PlaceholderText text={item.title} />
                    </h3>
                    <p className="text-[0.9375rem] leading-relaxed text-ink/85">
                      <PlaceholderText text={item.summary} />
                    </p>
                    {item.distanceOrDuration ? (
                      <p className="text-sm text-mist">
                        {item.distanceOrDuration}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </Reveal>
          </Container>
        </Section>
      ) : null}

      {seasonal.length > 0 ? (
        <Section tone="beige" spacing="compact">
          <Container size="wide">
            <div className="rounded-[2px] border border-beige-300 bg-paper p-8">
              <p className="type-eyebrow text-brass-600">Seasonal notes</p>
              <h2 className="mt-2 font-display text-2xl font-medium text-forest-700 md:text-3xl">
                Planning around Vagamon weather
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">
                Monsoon brings dramatic mist and deep green hills, post-monsoon
                and winter offer crisp cool mornings, and summer stays refreshingly
                mild compared to the plains. Pack a light jacket for the
                evenings, and message us anytime for current road and weather
                conditions.
              </p>
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        eyebrow="PLAN YOUR VISIT"
        heading="Ask our team for local tips"
        body="Call or message us on WhatsApp to ask about road conditions, weather and nearby places."
        primaryLabel="Chat on WhatsApp"
        primaryWhatsAppE164={site.primaryWhatsAppE164}
        secondaryLabel="Call us"
        primaryPhoneE164={primaryPhone.e164}
        primaryPhoneDisplay={primaryPhone.display}
      />
    </>
  );
}
