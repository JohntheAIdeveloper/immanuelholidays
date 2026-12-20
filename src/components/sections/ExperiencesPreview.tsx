import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { Reveal } from "@/components/motion/Reveal";
import type { Experience, HomePageContent } from "@/types/domain";

interface ExperiencesPreviewProps {
  copy: HomePageContent["experiencesPreview"];
  experiences: Experience[];
}

export function ExperiencesPreview({
  copy,
  experiences,
}: ExperiencesPreviewProps) {
  if (experiences.length === 0) return null;

  const [lead, ...rest] = experiences.slice(0, 3);
  if (!lead) return null;

  return (
    <Section tone="paper">
      <Container>
        <Reveal className="flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow={copy.eyebrow} title={copy.heading} />
            <Link
              href="/experiences"
              className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-semibold text-forest-700 underline underline-offset-8 transition-colors hover:text-forest-500"
            >
              <span>{copy.viewAllLabel}</span>
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Lead large tile */}
            <article className="flex flex-col gap-4 lg:col-span-7">
              {lead.image ? (
                <Link href="/experiences" className="group block overflow-hidden rounded-[2px]">
                  <ResponsiveImage
                    image={lead.image}
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    aspectClass="aspect-[4/3]"
                    imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </Link>
              ) : null}
              <p className="type-eyebrow text-brass-600">{lead.category}</p>
              <h3 className="type-h3 text-forest-700">
                <PlaceholderText text={lead.title} />
              </h3>
              <p className="max-w-xl text-ink/85">
                <PlaceholderText text={lead.summary} />
              </p>
            </article>

            {/* Two stacked smaller tiles */}
            <div className="flex flex-col gap-8 lg:col-span-5">
              {rest.map((item) => (
                <article key={item.id} className="flex flex-col gap-3">
                  {item.image ? (
                    <Link href="/experiences" className="group block overflow-hidden rounded-[2px]">
                      <ResponsiveImage
                        image={item.image}
                        sizes="(min-width: 1024px) 38vw, 100vw"
                        aspectClass="aspect-[16/10]"
                        imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </Link>
                  ) : null}
                  <p className="type-eyebrow text-brass-600">{item.category}</p>
                  <h3 className="font-display text-2xl font-medium text-forest-700">
                    <PlaceholderText text={item.title} />
                  </h3>
                  {item.distanceOrDuration ? (
                    <p className="text-sm text-mist">{item.distanceOrDuration}</p>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
