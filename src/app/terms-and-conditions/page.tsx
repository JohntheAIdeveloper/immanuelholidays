import type { Metadata } from "next";
import { getSite, getTerms } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { LegalDocumentView } from "@/components/legal/LegalDocumentView";

export const dynamic = "error";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return buildPageMetadata({
    title: "Terms & Conditions",
    description:
      "Terms and conditions governing website use and booking enquiries for Immanuel Holidays Stay in Vagamon, Kerala.",
    path: "/terms-and-conditions",
    image: site.defaultOgImage,
  });
}

export default async function TermsPage() {
  const doc = await getTerms();
  return <LegalDocumentView document={doc} />;
}
