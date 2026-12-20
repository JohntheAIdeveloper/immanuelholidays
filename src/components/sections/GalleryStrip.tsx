import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { Reveal } from "@/components/motion/Reveal";
import type { ImageRef } from "@/types/domain";

interface GalleryStripProps {
  eyebrow: string;
  heading: string;
  viewAllLabel: string;
  images: ImageRef[];
  tone?: "paper" | "beige";
}

export function GalleryStrip({
  eyebrow,
  heading,
  viewAllLabel,
  images,
  tone = "beige",
}: GalleryStripProps) {
  if (images.length === 0) return null;

  const strip = images.slice(0, 5);

  return (
    <Section tone={tone}>
      <Container>
        <Reveal className="flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow={eyebrow} title={heading} />
            <Link
              href="/gallery"
              className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-semibold text-forest-700 underline underline-offset-8 transition-colors hover:text-forest-500"
            >
              <span>{viewAllLabel}</span>
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
            {strip.map((img, idx) => (
              <Link
                key={`${img.src}-${idx}`}
                href="/gallery"
                className={idx === 4 ? "col-span-2 lg:col-span-1" : ""}
              >
                <ResponsiveImage
                  image={img}
                  sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                  aspectClass="aspect-[4/3] lg:aspect-[4/5]"
                  className="transition-opacity duration-150 hover:opacity-90"
                />
              </Link>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
