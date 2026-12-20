import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { getContactContent, getSite } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import { DEFAULT_GENERIC_WHATSAPP_MESSAGE } from "@/config/constants";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export const dynamic = "error";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return buildPageMetadata({
    title: "Contact & Location",
    description:
      "Call or WhatsApp Immanuel Holidays Stay on +91 9605605747 or +91 7607782551. Vagamon, Idukki, Kerala 685503.",
    path: "/contact",
    image: site.defaultOgImage,
  });
}

export default async function ContactPage() {
  const [site, content] = await Promise.all([getSite(), getContactContent()]);

  return (
    <>
      <Section tone="paper" spacing="compact" className="pt-28 md:pt-36">
        <Container>
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow={content.eyebrow}
              title={content.heading}
              lede={content.lede}
              as="h1"
            />
          </div>

          {/* Two phone blocks */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {site.phones.map((phone) => (
              <div
                key={phone.id}
                className="flex flex-col gap-5 rounded-[2px] border border-beige-300 bg-beige-100 p-7"
              >
                <div>
                  <p className="type-eyebrow text-brass-600">
                    {phone.primary ? "Primary line" : "Alternate line"}
                  </p>
                  <p className="mt-2 font-display text-3xl font-medium text-forest-700">
                    {phone.display}
                  </p>
                  <p className="mt-1 text-sm text-mist">
                    <PlaceholderText text={phone.label} />
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <ButtonLink
                    href={buildTelHref(phone.e164)}
                    variant="secondary"
                    ariaLabel={`Call ${phone.display}`}
                  >
                    <Phone
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>Call</span>
                  </ButtonLink>
                  {phone.whatsapp ? (
                    <ButtonLink
                      href={buildWhatsAppUrl(
                        phone.e164,
                        DEFAULT_GENERIC_WHATSAPP_MESSAGE
                      )}
                      variant="primary"
                      pill
                      external
                      ariaLabel={`Chat on WhatsApp at ${phone.display}`}
                    >
                      <MessageCircle
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>WhatsApp</span>
                    </ButtonLink>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Address & Map */}
      <Section tone="beige" spacing="compact">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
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
                    image={content.mapImage}
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    aspectClass="aspect-[4/3]"
                    imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </a>
              ) : (
                <ResponsiveImage
                  image={content.mapImage}
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  aspectClass="aspect-[4/3]"
                />
              )}
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <h2 className="type-h2 text-forest-700">
                {content.addressHeading}
              </h2>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-brass-600"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed text-ink">
                  {site.address.line1 ? (
                    <>
                      <PlaceholderText text={site.address.line1} />
                      <br />
                    </>
                  ) : null}
                  {site.address.landmark ? (
                    <>
                      <PlaceholderText text={site.address.landmark} />
                      <br />
                    </>
                  ) : null}
                  {site.address.locality}, {site.address.district}
                  <br />
                  {site.address.state} – {site.address.postalCode},{" "}
                  {site.address.country}
                </address>
              </div>

              {site.mapUrl ? (
                <div>
                  <ButtonLink href={site.mapUrl} variant="secondary" external>
                    <span>Open in Google Maps</span>
                    <ExternalLink
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </ButtonLink>
                </div>
              ) : null}

              <div className="border-t border-beige-300 pt-5">
                <h3 className="flex items-center gap-2 font-body text-xs font-semibold tracking-[0.14em] text-brass-600 uppercase">
                  <Clock
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{content.hoursHeading}</span>
                </h3>
                <dl className="mt-3 flex flex-col gap-2 text-sm text-ink/90">
                  <div className="flex justify-between gap-4">
                    <dt className="text-mist">Arrival &amp; departure</dt>
                    <dd className="text-right">Confirmed on call or WhatsApp</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-mist">Exact directions</dt>
                    <dd className="text-right">Shared before arrival</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-mist">Best way to reach us</dt>
                    <dd className="text-right">Phone or WhatsApp</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* How to reach */}
      <Section tone="paper" spacing="compact">
        <Container size="wide">
          <SectionHeading
            eyebrow={content.howToReach.eyebrow}
            title={content.howToReach.heading}
          />
          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-beige-300 pt-8 md:grid-cols-3">
            {content.howToReach.items.map((item) => (
              <div key={item.id} className="flex flex-col gap-2">
                <h3 className="font-display text-2xl font-medium text-forest-700">
                  {item.label}
                </h3>
                <p className="text-sm leading-relaxed text-ink/85">
                  <PlaceholderText text={item.detail} />
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-[2px] border border-beige-300 bg-beige-100 p-8 md:flex md:items-center md:justify-between md:gap-8">
            <div className="max-w-xl">
              <p className="type-eyebrow text-brass-600">
                {content.enquiryCta.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium text-forest-700 md:text-3xl">
                {content.enquiryCta.heading}
              </h2>
              <p className="mt-2 text-sm text-mist">
                {content.enquiryCta.body}
              </p>
            </div>
            <div className="mt-5 shrink-0 md:mt-0">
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
                <span>{content.enquiryCta.buttonLabel}</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
