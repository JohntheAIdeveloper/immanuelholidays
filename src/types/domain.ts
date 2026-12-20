export type Status = "placeholder" | "published";

export interface ImageRef {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  blurDataURL?: string;
}

export interface Phone {
  id: string;
  label: string;
  display: string;
  e164: string;
  whatsapp: boolean;
  primary?: boolean;
}

export interface Address {
  line1: string | null;
  landmark: string | null;
  locality: "Vagamon";
  district: "Idukki";
  state: "Kerala";
  postalCode: "685503";
  country: "India";
}

export interface SiteConfig {
  name: string;
  category: string;
  tagline: string | null;
  shortDescription: string | null;
  address: Address;
  phones: Phone[];
  primaryWhatsAppE164: string;
  email: string | null;
  mapUrl: string | null;
  coordinates: { lat: number; lng: number } | null;
  social: { platform: string; url: string }[];
  checkInTime: string | null;
  checkOutTime: string | null;
  receptionHours: string | null;
  siteUrl: string;
  logo: ImageRef | null;
  defaultOgImage: ImageRef | null;
}

export interface RoomCapacity {
  adults: number | null;
  children: number | null;
  maxGuests: number | null;
}

export interface Room {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string[];
  capacity: RoomCapacity;
  bedConfiguration: string | null;
  sizeSqFt: number | null;
  viewDescription: string | null;
  facilityIds: string[];
  images: ImageRef[];
  priceFrom: { amountInr: number; unit: "night" } | null;
  featured: boolean;
  order: number;
  status: Status;
}

export interface Facility {
  id: string;
  label: string;
  scope: "property" | "room";
  description?: string | null;
  status: Status;
}

export interface GalleryImage extends ImageRef {
  id: string;
  category: string;
  roomId?: string;
  order: number;
  status: Status;
}

export interface Experience {
  id: string;
  slug: string;
  title: string;
  summary: string;
  image: ImageRef | null;
  distanceOrDuration: string | null;
  category: "on-property" | "nearby" | "seasonal";
  featured?: boolean;
  order: number;
  status: Status;
}

export interface LegalSection {
  id: string;
  heading: string;
  body: string[];
}

export interface LegalDocument {
  title: string;
  eyebrow: string;
  lede: string;
  lastUpdated: string | null;
  reviewedBy: string | null;
  sections: LegalSection[];
  status: Status;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationConfig {
  header: NavItem[];
  footerQuickLinks: NavItem[];
  footerLegalLinks: NavItem[];
  primaryCtaLabel: string;
  primaryCtaHref: string;
}

export interface HomePageContent {
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string | null;
    primaryCta: string;
    secondaryCta: string;
    image: ImageRef;
  };
  story: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    linkLabel: string;
    linkHref: string;
    primaryImage: ImageRef;
    secondaryImage: ImageRef;
  };
  roomsPreview: {
    eyebrow: string;
    heading: string;
    viewAllLabel: string;
    ratesNote: string;
  };
  photoBreak: {
    image: ImageRef;
    quote: string;
    attribution: string | null;
  };
  experiencesPreview: {
    eyebrow: string;
    heading: string;
    viewAllLabel: string;
  };
  facilities: {
    eyebrow: string;
    heading: string;
    note: string;
  };
  galleryStrip: {
    eyebrow: string;
    heading: string;
    viewAllLabel: string;
  };
  location: {
    eyebrow: string;
    heading: string;
    mapCtaLabel: string;
    mapPlaceholderNote: string;
    mapImage: ImageRef;
  };
  closingCta: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
  status: Status;
}

export interface AboutPageContent {
  eyebrow: string;
  heading: string;
  lede: string;
  heroImage: ImageRef;
  story: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    image: ImageRef;
  };
  hosts: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    image: ImageRef;
  };
  values: {
    eyebrow: string;
    heading: string;
    items: { id: string; title: string; description: string }[];
  };
  photoStrip: ImageRef[];
  closingCta: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
  status: Status;
}

export interface ContactPageContent {
  eyebrow: string;
  heading: string;
  lede: string;
  phonesHeading: string;
  addressHeading: string;
  hoursHeading: string;
  howToReach: {
    eyebrow: string;
    heading: string;
    items: { id: string; label: string; detail: string }[];
  };
  enquiryCta: {
    eyebrow: string;
    heading: string;
    body: string;
    buttonLabel: string;
  };
  mapImage: ImageRef;
  status: Status;
}
