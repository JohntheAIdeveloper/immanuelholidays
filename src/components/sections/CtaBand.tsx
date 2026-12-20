import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import { DEFAULT_GENERIC_WHATSAPP_MESSAGE } from "@/config/constants";

interface CtaBandProps {
  eyebrow: string;
  heading: string;
  body: string;
  primaryLabel: string;
  primaryHref?: string;
  primaryWhatsAppE164?: string;
  secondaryLabel: string;
  secondaryHref?: string;
  primaryPhoneE164?: string;
  primaryPhoneDisplay?: string;
}

export function CtaBand({
  eyebrow,
  heading,
  body,
  primaryLabel,
  primaryHref,
  primaryWhatsAppE164,
  secondaryLabel,
  secondaryHref,
  primaryPhoneE164,
  primaryPhoneDisplay,
}: CtaBandProps) {
  const resolvedPrimaryHref =
    primaryHref ??
    (primaryWhatsAppE164
      ? buildWhatsAppUrl(primaryWhatsAppE164, DEFAULT_GENERIC_WHATSAPP_MESSAGE)
      : "/contact");
  const isPrimaryExternal = resolvedPrimaryHref.startsWith("http");

  const resolvedSecondaryHref =
    secondaryHref ??
    (primaryPhoneE164 ? buildTelHref(primaryPhoneE164) : "/contact");

  return (
    <Section tone="forest" spacing="compact">
      <Container size="prose" className="text-center">
        <div className="flex flex-col items-center gap-6">
          <SectionHeading
            eyebrow={eyebrow}
            title={heading}
            lede={body}
            tone="light"
            align="center"
          />
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink
              href={resolvedPrimaryHref}
              variant="light"
              pill
              external={isPrimaryExternal}
            >
              <MessageCircle
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{primaryLabel}</span>
            </ButtonLink>
            <ButtonLink
              href={resolvedSecondaryHref}
              variant="secondary"
              ariaLabel={
                primaryPhoneDisplay && !secondaryHref
                  ? `Call ${primaryPhoneDisplay}`
                  : undefined
              }
              className="border-paper text-paper hover:bg-paper hover:text-forest-900"
            >
              {!secondaryHref && primaryPhoneE164 ? (
                <Phone
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ) : null}
              <span>{secondaryLabel}</span>
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
