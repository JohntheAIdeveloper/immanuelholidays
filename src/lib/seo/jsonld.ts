import { isPlaceholder } from "@/lib/placeholders";
import type { Facility, Room, SiteConfig } from "@/types/domain";

/**
 * Generates LodgingBusiness JSON-LD using ONLY verified, non-placeholder facts.
 * Never outputs aggregateRating, review, invented prices, or fake hours.
 */
export function buildLodgingBusinessJsonLd(site: SiteConfig) {
  const streetAddress =
    site.address.line1 && !isPlaceholder(site.address.line1)
      ? site.address.line1
      : undefined;

  const sameAs = site.social
    .map((s) => s.url)
    .filter((url) => url.startsWith("https://") || url.startsWith("http://"));

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: site.name,
    url: site.siteUrl,
    telephone: site.phones.map((p) => p.e164),
    address: {
      "@type": "PostalAddress",
      ...(streetAddress ? { streetAddress } : {}),
      addressLocality: site.address.locality,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: "IN",
    },
  };

  if (site.defaultOgImage?.src) {
    data.image = `${site.siteUrl}${site.defaultOgImage.src}`;
  }

  if (site.email && !isPlaceholder(site.email)) {
    data.email = site.email;
  }

  if (site.coordinates) {
    data.geo = {
      "@type": "GeoCoordinates",
      latitude: site.coordinates.lat,
      longitude: site.coordinates.lng,
    };
  }

  if (sameAs.length > 0) {
    data.sameAs = sameAs;
  }

  if (site.checkInTime && !isPlaceholder(site.checkInTime)) {
    data.checkinTime = site.checkInTime;
  }

  if (site.checkOutTime && !isPlaceholder(site.checkOutTime)) {
    data.checkoutTime = site.checkOutTime;
  }

  return data;
}

/**
 * Generates HotelRoom JSON-LD only with non-null, non-placeholder fields.
 */
export function buildHotelRoomJsonLd(
  room: Room,
  facilities: Facility[],
  siteUrl: string
) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    url: `${siteUrl}/rooms/${room.slug}`,
  };

  if (!isPlaceholder(room.name)) {
    data.name = room.name;
  }

  if (!isPlaceholder(room.summary)) {
    data.description = room.summary;
  }

  if (room.images.length > 0) {
    data.image = room.images.map((img) => `${siteUrl}${img.src}`);
  }

  if (room.capacity.maxGuests !== null) {
    data.occupancy = {
      "@type": "QuantitativeValue",
      maxValue: room.capacity.maxGuests,
    };
  }

  if (room.bedConfiguration && !isPlaceholder(room.bedConfiguration)) {
    data.bed = {
      "@type": "BedDetails",
      typeOfBed: room.bedConfiguration,
    };
  }

  if (room.sizeSqFt !== null) {
    data.floorSize = {
      "@type": "QuantitativeValue",
      value: room.sizeSqFt,
      unitCode: "FTK",
    };
  }

  const verifiedAmenities = facilities
    .filter((f) => f.label && !isPlaceholder(f.label))
    .map((f) => ({
      "@type": "LocationFeatureSpecification",
      name: f.label,
      value: true,
    }));

  if (verifiedAmenities.length > 0) {
    data.amenityFeature = verifiedAmenities;
  }

  return data;
}
