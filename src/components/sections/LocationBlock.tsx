import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import { DEFAULT_GENERIC_WHATSAPP_MESSAGE } from "@/config/constants";
import type { HomePageContent, SiteConfig } from "@/types/domain";

interface LocationBlockProps {
  location: HomePageContent["location"];
  site: SiteConfig;
  tone?: "paper" | "beige";
}

export function LocationBlock({
  location,
  site,
  tone = "paper",
}: LocationBlockProps) {
  return (
    <Section tone={tone}>
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {site.mapUrl ? (
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Immanuel Holidays Stay location in Google Maps"
                className="group block overflow-hidden rounded-[2px]"
              >
                <ResponsiveImage
                  image={location.mapImage}
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  aspectClass="aspect-[4/3]"
                  imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </a>
            ) : (
              <ResponsiveImage
                image={location.mapImage}
                sizes="(min-width: 1024px) 56vw, 100vw"
                aspectClass="aspect-[4/3]"
              />
            )}
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <SectionHeading eyebrow={location.eyebrow} title={location.heading} />

            <div className="flex items-start gap-3 text-ink">
              <MapPin
                className="mt-1 h-5 w-5 shrink-0 text-brass-600"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <address className="not-italic leading-relaxed">
                {site.address.line1 ? (
                  <>
                    <PlaceholderText text={site.address.line1} />
                    <br />
                  </>
                ) : null}
                {site.address.locality}, {site.address.district}
                <br />
                {site.address.state} – {site.address.postalCode},{" "}
                {site.address.country}
              </address>
            </div>

            <div className="flex flex-col gap-3 border-t border-beige-300 pt-5">
              {site.phones.map((phone) => (
                <div
                  key={phone.id}
                  className="flex flex-wrap items-center justify-between gap-2"
                >
                  <a
                    href={buildTelHref(phone.e164)}
                    aria-label={`Call ${phone.display}`}
                    className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-medium text-forest-700 hover:text-forest-500"
                  >
                    <Phone
                      className="h-4 w-4 text-brass-600"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{phone.display}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      phone.e164,
                      DEFAULT_GENERIC_WHATSAPP_MESSAGE
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat on WhatsApp at ${phone.display}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-forest-700 underline underline-offset-4 hover:text-forest-500"
                  >
                    <MessageCircle
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </div>
              ))}
            </div>

            <div className="pt-2">
              {site.mapUrl ? (
                <ButtonLink href={site.mapUrl} variant="secondary" external>
                  <span>{location.mapCtaLabel}</span>
                  <ExternalLink
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </ButtonLink>
              ) : (
                <p className="rounded-[2px] border border-dashed border-brass-600/60 bg-beige-100/70 px-4 py-3 text-sm text-mist">
                  {location.mapPlaceholderNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
