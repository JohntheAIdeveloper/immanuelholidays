import type { Facility } from "@/types/domain";

/**
 * Owner-supplied amenities available at Immanuel Holidays Stay.
 */
export const facilities: Facility[] = [
  {
    id: "fac-parking",
    label: "Parking",
    scope: "property",
    description: "On-site parking space for guests.",
    status: "published",
  },
  {
    id: "fac-hot-water",
    label: "Hot water",
    scope: "property",
    description: "Hot water facility available.",
    status: "published",
  },
  {
    id: "fac-wifi",
    label: "Wi-Fi",
    scope: "property",
    description: "Wi-Fi connectivity at the stay.",
    status: "published",
  },
  {
    id: "fac-tv",
    label: "TV",
    scope: "property",
    description: "Television provided for guest entertainment.",
    status: "published",
  },
  {
    id: "fac-water",
    label: "Drinking water",
    scope: "property",
    description: "Clean drinking water provided.",
    status: "published",
  },
  {
    id: "fac-towel",
    label: "Towels",
    scope: "property",
    description: "Fresh towels provided for guests.",
    status: "published",
  },
];
