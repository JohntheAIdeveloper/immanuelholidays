import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { getNavigation, getSite } from "@/lib/data";
import { env } from "@/config/env";
import { buildLodgingBusinessJsonLd } from "@/lib/seo/jsonld";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SkipLink } from "@/components/layout/SkipLink";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StickyCtaBar } from "@/components/layout/StickyCtaBar";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: true,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: "Immanuel Holidays Stay, Vagamon, Kerala",
    template: "%s | Immanuel Holidays Stay",
  },
  description:
    "Holiday stay in Vagamon, Idukki, Kerala. Enquire on WhatsApp for availability and rates.",
  robots: env.isProduction
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [site, navigation] = await Promise.all([getSite(), getNavigation()]);
  const primaryPhone =
    site.phones.find((p) => p.primary) ?? site.phones[0]!;
  const jsonLd = buildLodgingBusinessJsonLd(site);

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-paper font-body text-ink antialiased">
        <MotionProvider>
          <SkipLink />
          <SiteHeader
            businessName={site.name}
            navigation={navigation}
            phones={site.phones}
            primaryWhatsAppE164={site.primaryWhatsAppE164}
          />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter site={site} navigation={navigation} />
          <StickyCtaBar
            primaryPhoneE164={primaryPhone.e164}
            primaryPhoneDisplay={primaryPhone.display}
          />
          <JsonLd data={jsonLd} />
        </MotionProvider>
      </body>
    </html>
  );
}
