import { siteConfig } from "@/data/site";
import { navigationConfig } from "@/data/navigation";
import { facilities } from "@/data/facilities";
import { galleryImages } from "@/data/gallery";
import { experiences } from "@/data/experiences";
import { homePageContent } from "@/data/pages/home";
import { aboutPageContent } from "@/data/pages/about";
import { contactPageContent } from "@/data/pages/contact";
import { privacyPolicy } from "@/data/legal/privacy-policy";
import { termsDocument } from "@/data/legal/terms";
import type {
  AboutPageContent,
  ContactPageContent,
  Experience,
  Facility,
  GalleryImage,
  HomePageContent,
  LegalDocument,
  NavigationConfig,
  SiteConfig,
} from "@/types/domain";

export async function getSite(): Promise<SiteConfig> {
  return siteConfig;
}

export async function getNavigation(): Promise<NavigationConfig> {
  return navigationConfig;
}

export async function getFacilities(
  scope?: "property" | "room"
): Promise<Facility[]> {
  if (!scope) return [...facilities];
  return facilities.filter((f) => f.scope === scope);
}

export async function getFacilitiesByIds(ids: string[]): Promise<Facility[]> {
  const set = new Set(ids);
  return facilities.filter((f) => set.has(f.id));
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  return [...galleryImages].sort((a, b) => a.order - b.order);
}

export async function getGalleryCategories(): Promise<string[]> {
  const images = await getGalleryImages();
  const seen = new Set<string>();
  for (const img of images) {
    seen.add(img.category);
  }
  return Array.from(seen);
}

export async function getExperiences(): Promise<Experience[]> {
  return [...experiences].sort((a, b) => a.order - b.order);
}

export async function getHomeContent(): Promise<HomePageContent> {
  return homePageContent;
}

export async function getAboutContent(): Promise<AboutPageContent> {
  return aboutPageContent;
}

export async function getContactContent(): Promise<ContactPageContent> {
  return contactPageContent;
}

export async function getPrivacyPolicy(): Promise<LegalDocument> {
  return privacyPolicy;
}

export async function getTerms(): Promise<LegalDocument> {
  return termsDocument;
}
