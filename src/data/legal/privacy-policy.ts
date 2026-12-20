import type { LegalDocument } from "@/types/domain";

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  eyebrow: "LEGAL",
  lede: "How the Immanuel Holidays Stay website handles information when you browse or contact us directly.",
  lastUpdated: "December 2026",
  reviewedBy: "Immanuel Holidays Stay",
  sections: [
    {
      id: "overview",
      heading: "1. Overview",
      body: [
        "This website is operated for Immanuel Holidays Stay, located in Vagamon, Idukki, Kerala – 685503, India.",
        "This website is a fast, static informational site. It does not operate user accounts, online booking forms, online payments, or a server-side database.",
      ],
    },
    {
      id: "phone-and-whatsapp",
      heading: "2. Direct calls and WhatsApp conversations",
      body: [
        "If you choose to call or message us on +91 96056 05747 or +91 76077 82551, any information you share is handled directly by Immanuel Holidays Stay solely to respond to your message and assist with your visit.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "3. Cookies",
      body: [
        "This website does not set advertising cookies or sell visitor information to third parties.",
      ],
    },
    {
      id: "third-party-links",
      heading: "4. External links",
      body: [
        "Links to WhatsApp (wa.me), phone dialers (tel:), and Google Maps open external apps or websites governed by their own privacy policies.",
      ],
    },
    {
      id: "contact",
      heading: "5. Privacy contact",
      body: [
        "For any questions about this policy, please contact Immanuel Holidays Stay directly on +91 96056 05747 or +91 76077 82551.",
      ],
    },
  ],
  status: "published",
};
