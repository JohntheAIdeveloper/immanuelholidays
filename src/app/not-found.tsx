import { MessageCircle } from "lucide-react";
import { getSite } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { DEFAULT_GENERIC_WHATSAPP_MESSAGE } from "@/config/constants";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default async function NotFound() {
  const site = await getSite();

  return (
    <Section tone="paper" className="pt-36 pb-24 md:pt-44 md:pb-32">
      <Container size="prose" className="text-center">
        <div className="flex flex-col items-center gap-6">
          <Eyebrow>404 · Page not found</Eyebrow>
          <h1 className="type-h1 text-forest-700">
            We couldn&apos;t find that page
          </h1>
          <p className="type-lede text-mist">
            The link may be outdated or mistyped. Explore our gallery,
            experiences or contact details below.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/" variant="secondary">
              Home
            </ButtonLink>
            <ButtonLink href="/gallery" variant="secondary">
              Gallery
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Contact
            </ButtonLink>
            <ButtonLink
              href={buildWhatsAppUrl(
                site.primaryWhatsAppE164,
                DEFAULT_GENERIC_WHATSAPP_MESSAGE
              )}
              variant="primary"
              pill
              external
            >
              <MessageCircle
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>WhatsApp Us</span>
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
