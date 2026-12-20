import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import type { ImageRef } from "@/types/domain";

interface StoryBlockProps {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  primaryImage: ImageRef;
  secondaryImage?: ImageRef;
  linkLabel?: string;
  linkHref?: string;
  tone?: "paper" | "beige";
  flip?: boolean;
}

export function StoryBlock({
  eyebrow,
  heading,
  paragraphs,
  primaryImage,
  secondaryImage,
  linkLabel,
  linkHref,
  tone = "paper",
  flip = false,
}: StoryBlockProps) {
  return (
    <Section tone={tone}>
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            className={
              flip ? "lg:order-2 lg:col-span-6" : "lg:order-1 lg:col-span-6"
            }
          >
            <ImageReveal className="relative">
              <ResponsiveImage
                image={primaryImage}
                sizes="(min-width: 1024px) 48vw, 100vw"
                aspectClass="aspect-[4/5]"
              />
              {secondaryImage ? (
                <div className="mt-6 hidden w-48 border-4 border-paper md:block lg:absolute lg:-right-10 lg:-bottom-10 lg:mt-0 lg:w-52">
                  <ResponsiveImage
                    image={secondaryImage}
                    sizes="220px"
                    aspectClass="aspect-square"
                  />
                </div>
              ) : null}
            </ImageReveal>
          </div>

          <Reveal
            className={
              flip
                ? "flex flex-col gap-6 lg:order-1 lg:col-span-6 lg:pr-8"
                : "flex flex-col gap-6 lg:order-2 lg:col-span-6 lg:pl-10"
            }
          >
            <SectionHeading eyebrow={eyebrow} title={heading} />
            <div className="flex max-w-[60ch] flex-col gap-4 text-ink/90">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>
                  <PlaceholderText text={paragraph} />
                </p>
              ))}
            </div>
            {linkLabel && linkHref ? (
              <div className="pt-2">
                <Link
                  href={linkHref}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-semibold text-forest-700 underline underline-offset-8 transition-colors hover:text-forest-500"
                >
                  <span>{linkLabel}</span>
                  <ArrowRight
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
