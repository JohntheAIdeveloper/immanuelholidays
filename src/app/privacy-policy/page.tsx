import type { Metadata } from "next";
import { getPrivacyPolicy, getSite } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { LegalDocumentView } from "@/components/legal/LegalDocumentView";

export const dynamic = "error";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return buildPageMetadata({
    title: "Privacy Policy",
    description:
      "Privacy policy for the Immanuel Holidays Stay website explaining how enquiry messages are handled without server-side storage.",
    path: "/privacy-policy",
    image: site.defaultOgImage,
  });
}

export default async function PrivacyPolicyPage() {
  const doc = await getPrivacyPolicy();
  return <LegalDocumentView document={doc} />;
}
