import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import { DEFAULT_GENERIC_WHATSAPP_MESSAGE } from "@/config/constants";
import type { NavigationConfig, SiteConfig } from "@/types/domain";

interface SiteFooterProps {
  site: SiteConfig;
  navigation: NavigationConfig;
}

export function SiteFooter({ site, navigation }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-900 text-paper">
      <Container className="py-16 pb-28 md:py-20 md:pb-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand & address */}
          <div className="flex flex-col gap-5 md:col-span-5">
            <Link
              href="/"
              className="font-display text-2xl font-medium tracking-tight text-paper md:text-3xl"
            >
              {site.name}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-beige-200/85">
              {site.category}
            </p>
            <div className="flex items-start gap-2.5 text-sm text-beige-200">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-moss-300"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <address className="not-italic leading-relaxed">
                {site.address.line1 ? (
                  <>
                    <PlaceholderText text={site.address.line1} tone="light" />
                    <br />
                  </>
                ) : null}
                {site.address.locality}, {site.address.district}
                <br />
                {site.address.state} – {site.address.postalCode},{" "}
                {site.address.country}
              </address>
            </div>
          </div>

          {/* Contact numbers */}
          <div className="flex flex-col gap-4 md:col-span-3">
            <h2 className="font-body text-xs font-semibold tracking-[0.16em] text-moss-300 uppercase">
              Contact
            </h2>
            <ul className="flex flex-col gap-3">
              {site.phones.map((phone) => (
                <li key={phone.id} className="flex flex-col gap-1">
                  <a
                    href={buildTelHref(phone.e164)}
                    aria-label={`Call ${phone.display}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-medium text-paper underline-offset-4 hover:underline"
                  >
                    <Phone
                      className="h-4 w-4 text-moss-300"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{phone.display}</span>
                  </a>
                  {phone.whatsapp ? (
                    <a
                      href={buildWhatsAppUrl(
                        phone.e164,
                        DEFAULT_GENERIC_WHATSAPP_MESSAGE
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Chat on WhatsApp at ${phone.display}`}
                      className="inline-flex items-center gap-2 pl-6 text-xs text-beige-200 underline-offset-4 hover:text-paper hover:underline"
                    >
                      <MessageCircle
                        className="h-3.5 w-3.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>WhatsApp</span>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-beige-200 underline-offset-4 hover:text-paper hover:underline"
              >
                {site.email}
              </a>
            ) : null}
            {site.social.length > 0 ? (
              <ul className="mt-2 flex flex-wrap gap-4 text-sm text-beige-200">
                {site.social.map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:text-paper hover:underline"
                    >
                      {item.platform}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-4 md:col-span-2">
            <h2 className="font-body text-xs font-semibold tracking-[0.16em] text-moss-300 uppercase">
              Explore
            </h2>
            <ul className="flex flex-col gap-2">
              {navigation.footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm text-beige-200 underline-offset-4 hover:text-paper hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-4 md:col-span-2">
            <h2 className="font-body text-xs font-semibold tracking-[0.16em] text-moss-300 uppercase">
              Policies
            </h2>
            <ul className="flex flex-col gap-2">
              {navigation.footerLegalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm text-beige-200 underline-offset-4 hover:text-paper hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-moss-300/25 pt-6 text-xs text-beige-200/80 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {site.name}. Vagamon, Idukki, Kerala.
          </p>
          <p>
            Reach us directly by phone or WhatsApp for stay details and
            directions.
          </p>
        </div>
      </Container>
    </footer>
  );
}
