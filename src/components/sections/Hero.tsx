import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { DEFAULT_GENERIC_WHATSAPP_MESSAGE } from "@/config/constants";
import type { HomePageContent } from "@/types/domain";

interface HeroProps {
  hero: HomePageContent["hero"];
  primaryWhatsAppE164: string;
}

export function Hero({ hero, primaryWhatsAppE164 }: HeroProps) {
  const whatsappHref = buildWhatsAppUrl(
    primaryWhatsAppE164,
    DEFAULT_GENERIC_WHATSAPP_MESSAGE
  );

  return (
    <section
      aria-label="Immanuel Holidays Stay overview"
      className="relative flex min-h-[85svh] w-full items-end overflow-hidden bg-forest-900 text-paper lg:min-h-[100svh]"
    >
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        sizes="100vw"
        priority
        fetchPriority="high"
        quality={85}
        className="object-cover"
      />

      {/* Flat subtle overlay scrim solely for WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-forest-900/55"
      />

      <Container className="relative z-10 flex flex-col gap-6 pt-32 pb-16 md:pb-24 lg:pb-28">
        <div className="flex max-w-3xl flex-col gap-5">
          <Eyebrow tone="light">{hero.eyebrow}</Eyebrow>
          <h1 className="type-display text-paper">
            <PlaceholderText text={hero.heading} tone="light" />
          </h1>
          {hero.subheading ? (
            <p className="type-lede text-paper/95">
              <PlaceholderText text={hero.subheading} tone="light" />
            </p>
          ) : null}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink href={whatsappHref} variant="light" pill external>
            <MessageCircle
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{hero.primaryCta}</span>
          </ButtonLink>
          <ButtonLink
            href="/contact"
            variant="ghost"
            className="text-paper hover:text-beige-200"
          >
            {hero.secondaryCta}
          </ButtonLink>
        </div>

        <div
          aria-hidden="true"
          className="mt-6 hidden items-center gap-3 text-xs tracking-[0.2em] text-beige-200/85 uppercase lg:flex"
        >
          <span className="block h-px w-10 bg-beige-200/60" />
          <span>Scroll</span>
        </div>
      </Container>
    </section>
  );
}
