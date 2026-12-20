import type { LegalDocument } from "@/types/domain";

export const termsDocument: LegalDocument = {
  title: "Terms & Conditions",
  eyebrow: "LEGAL",
  lede: "General terms for browsing the Immanuel Holidays Stay website and contacting our team.",
  lastUpdated: "December 2026",
  reviewedBy: "Immanuel Holidays Stay",
  sections: [
    {
      id: "informational-site",
      heading: "1. Direct communication only",
      body: [
        "This website provides general information about Immanuel Holidays Stay, amenities and Vagamon surroundings. It does not process online bookings or collect online payments.",
        "Please speak with our team directly by phone or WhatsApp for stay details, directions and confirmations.",
      ],
    },
    {
      id: "rates-and-policies",
      heading: "2. Stay terms & guest policies",
      body: [
        "Current rates, check-in and check-out timings, identification requirements, cancellation terms and house rules are shared directly when you contact us by phone or WhatsApp.",
      ],
    },
    {
      id: "amenities",
      heading: "3. Amenities listed",
      body: [
        "Listed essentials—parking, hot water, Wi-Fi, TV, drinking water and towels—are provided at the property. Please mention any special requests when speaking with our team so we can assist you promptly.",
      ],
    },
    {
      id: "website-content",
      heading: "4. Imagery and local guide",
      body: [
        "Property photographs depict Immanuel Holidays Stay directly. Scenery photographs in the Vagamon & Experiences sections illustrate well-known public landscapes of the Vagamon region.",
      ],
    },
    {
      id: "contact",
      heading: "5. Contact",
      body: [
        "Immanuel Holidays Stay — Vagamon, Idukki, Kerala – 685503, India.",
        "Phone / WhatsApp: +91 96056 05747 or +91 76077 82551.",
      ],
    },
  ],
  status: "published",
};
