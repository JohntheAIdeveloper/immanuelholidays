import type { NavigationConfig } from "@/types/domain";
import { DEFAULT_GENERIC_WHATSAPP_MESSAGE } from "@/config/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const navigationConfig: NavigationConfig = {
  header: [
    { label: "Gallery", href: "/gallery" },
    { label: "Experiences", href: "/experiences" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerQuickLinks: [
    { label: "Home", href: "/" },
    { label: "Gallery", href: "/gallery" },
    { label: "Experiences", href: "/experiences" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLegalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
  primaryCtaLabel: "WhatsApp Us",
  primaryCtaHref: buildWhatsAppUrl(
    "+919605605747",
    DEFAULT_GENERIC_WHATSAPP_MESSAGE
  ),
};
