import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import type { HomePageContent } from "@/types/domain";

interface PhotoBreakProps {
  photoBreak: HomePageContent["photoBreak"];
}

export function PhotoBreak({ photoBreak }: PhotoBreakProps) {
  return (
    <Section tone="forest-dark" spacing="none" className="relative overflow-hidden">
      <div className="relative flex min-h-[24rem] w-full items-center justify-center md:min-h-[32rem]">
        <Image
          src={photoBreak.image.src}
          alt={photoBreak.image.alt}
          fill
          sizes="100vw"
          loading="lazy"
          quality={75}
          className="object-cover"
        />
        <div aria-hidden="true" className="scrim-flat absolute inset-0" />
        <Container size="prose" className="relative z-10 py-20 text-center">
          <figure className="flex flex-col items-center gap-5">
            <Eyebrow tone="light">Vagamon Highlands</Eyebrow>
            <blockquote className="font-display text-2xl leading-snug font-medium text-paper italic md:text-4xl">
              <PlaceholderText text={photoBreak.quote} tone="light" />
            </blockquote>
            {photoBreak.attribution ? (
              <figcaption className="text-sm text-beige-200">
                <PlaceholderText text={photoBreak.attribution} tone="light" />
              </figcaption>
            ) : null}
          </figure>
        </Container>
      </div>
    </Section>
  );
}
