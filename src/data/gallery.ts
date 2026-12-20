import type { GalleryImage } from "@/types/domain";

/**
 * Curated gallery featuring real property photographs and public Vagamon destination scenery.
 */
export const galleryImages: GalleryImage[] = [
  {
    id: "gal-exterior-evening",
    src: "/images/property/exterior-evening.webp",
    alt: "Evening exterior view of Immanuel Holidays Stay in Vagamon showing the stone-tiled facade and porch lighting",
    width: 1024,
    height: 768,
    caption: "Immanuel Holidays Stay — Evening exterior",
    category: "Property",
    order: 1,
    status: "published",
  },
  {
    id: "gal-facade-detail",
    src: "/images/property/facade-detail.webp",
    alt: "Close-up of the stone-tiled front facade, porch light and slatted windows at Immanuel Holidays Stay",
    width: 900,
    height: 900,
    caption: "Immanuel Holidays Stay — Entrance & stone-tiled porch detail",
    category: "Property",
    order: 2,
    status: "published",
  },
  {
    id: "gal-vagamon-meadows",
    src: "/images/vagamon/meadows-sunrise.webp",
    alt: "Sunlit rolling green meadows and layered misty hills of Vagamon, Idukki, Kerala",
    width: 1344,
    height: 756,
    caption: "Vagamon meadows at sunrise — Destination scenery",
    category: "Vagamon",
    order: 3,
    status: "published",
  },
  {
    id: "gal-vagamon-pine",
    src: "/images/vagamon/pine-forest.webp",
    alt: "Tall slender pine trees in soft morning mist inside Vagamon Pine Forest",
    width: 1152,
    height: 864,
    caption: "Vagamon Pine Forest — Destination scenery",
    category: "Vagamon",
    order: 4,
    status: "published",
  },
  {
    id: "gal-vagamon-panorama",
    src: "/images/vagamon/misty-hills-panorama.webp",
    alt: "Wide panoramic view of misty highland valleys and forest ridges around Vagamon, Kerala",
    width: 1344,
    height: 756,
    caption: "Misty hills of Vagamon — Destination scenery",
    category: "Vagamon",
    order: 5,
    status: "published",
  },
];
