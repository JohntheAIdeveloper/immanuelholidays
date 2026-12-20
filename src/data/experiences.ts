import type { Experience } from "@/types/domain";

/**
 * Curated guide to well-known experiences around Vagamon, Idukki, Kerala.
 * Distances and opening times are omitted so guests can confirm current details directly.
 */
export const experiences: Experience[] = [
  {
    id: "exp-meadows",
    slug: "vagamon-meadows",
    title: "Sunrise over Vagamon Meadows",
    summary:
      "Rolling emerald hills, cool highland breeze and layered Western Ghats views make the meadows a favourite morning stop for families, couples and photographers visiting Vagamon.",
    image: {
      src: "/images/vagamon/meadows-sunrise.webp",
      alt: "Rolling green meadows and misty hills of Vagamon at sunrise",
      width: 1344,
      height: 756,
      caption: "Vagamon rolling meadows",
    },
    distanceOrDuration: "Ask us for route directions",
    category: "nearby",
    featured: true,
    order: 1,
    status: "published",
  },
  {
    id: "exp-pine-forest",
    slug: "vagamon-pine-forest",
    title: "Quiet walks in the Pine Forest",
    summary:
      "Step beneath towering pine groves wrapped in cool mountain air—an unhurried afternoon walk ideal for escaping busy city streets.",
    image: {
      src: "/images/vagamon/pine-forest.webp",
      alt: "Tall pine trees in morning mist at Vagamon Pine Forest",
      width: 1152,
      height: 864,
      caption: "Vagamon Pine Forest",
    },
    distanceOrDuration: "Popular day outing",
    category: "nearby",
    order: 2,
    status: "published",
  },
  {
    id: "exp-misty-ridge",
    slug: "kurisumala-and-viewpoints",
    title: "Misty hilltops & viewpoints",
    summary:
      "Explore Vagamon's scenic hill ridges and viewpoints such as Kurisumala and Thangalpara—perfect for crisp morning panoramas and golden-hour views.",
    image: {
      src: "/images/vagamon/misty-hills-panorama.webp",
      alt: "Misty valleys and layered hilltops around Vagamon, Kerala",
      width: 1344,
      height: 756,
      caption: "Highland viewpoints in Vagamon",
    },
    distanceOrDuration: "Ideal early morning or dusk",
    category: "nearby",
    order: 3,
    status: "published",
  },
  {
    id: "exp-seasons",
    slug: "vagamon-through-the-seasons",
    title: "Vagamon across the seasons",
    summary:
      "Cool post-monsoon greenery, mist-filled monsoon mornings, and crisp winter evenings make Vagamon rewarding year-round. Call or message us for today's weather before you travel.",
    image: {
      src: "/images/vagamon/meadows-sunrise.webp",
      alt: "Green highland landscape of Vagamon across the seasons",
      width: 1344,
      height: 756,
      caption: "Year-round highland climate",
    },
    distanceOrDuration: "Year-round destination",
    category: "seasonal",
    order: 4,
    status: "published",
  },
];
