import { env } from "@/config/env";
import type { SiteConfig } from "@/types/domain";

export const siteConfig: SiteConfig = {
  name: "Immanuel Holidays Stay",
  category: "Holiday stay / resort accommodation",
  tagline: "Calm highland stays in the misty hills of Vagamon",
  shortDescription:
    "Holiday stay in Vagamon, Idukki, Kerala featuring on-site parking, hot water, Wi-Fi, TV, drinking water and fresh towels. Call or message us on WhatsApp.",
  address: {
    line1: null,
    landmark: null,
    locality: "Vagamon",
    district: "Idukki",
    state: "Kerala",
    postalCode: "685503",
    country: "India",
  },
  phones: [
    {
      id: "phone-1",
      label: "Primary Call & WhatsApp",
      display: "+91 96056 05747",
      e164: "+919605605747",
      whatsapp: true,
      primary: true,
    },
    {
      id: "phone-2",
      label: "Alternate Call & WhatsApp",
      display: "+91 76077 82551",
      e164: "+917607782551",
      whatsapp: true,
      primary: false,
    },
  ],
  primaryWhatsAppE164: "+919605605747",
  email: null,
  mapUrl: "https://maps.app.goo.gl/5CbwgjvBGp7GFWMJ7",
  coordinates: null,
  social: [],
  checkInTime: null,
  checkOutTime: null,
  receptionHours: null,
  siteUrl: env.siteUrl,
  logo: {
    src: "/images/brand/logo.svg",
    alt: "Immanuel Holidays Stay wordmark",
    width: 180,
    height: 40,
  },
  defaultOgImage: {
    src: "/images/property/og-resort.jpg",
    alt: "Evening exterior view of Immanuel Holidays Stay in Vagamon, Idukki, Kerala",
    width: 1200,
    height: 630,
  },
};
