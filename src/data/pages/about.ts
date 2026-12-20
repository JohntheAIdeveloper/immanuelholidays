import type { AboutPageContent } from "@/types/domain";

export const aboutPageContent: AboutPageContent = {
  eyebrow: "ABOUT US",
  heading: "Immanuel Holidays Stay",
  lede: "A peaceful, welcoming holiday stay in Vagamon, Idukki, Kerala—built around clean essentials, calm mountain surroundings and genuine personal hospitality.",
  heroImage: {
    src: "/images/property/exterior-evening.webp",
    alt: "Evening exterior view of Immanuel Holidays Stay in Vagamon",
    width: 1024,
    height: 768,
  },
  story: {
    eyebrow: "OUR STORY",
    heading: "Simple, restful stays in Kerala's Western Ghats",
    paragraphs: [
      "Vagamon has long drawn travellers looking for something quieter than crowded tourist hubs—cool highland air, misty mornings and green slopes that invite you to slow down.",
      "Immanuel Holidays Stay offers a straightforward, welcoming getaway without unnecessary fuss. When you arrive, you have on-site parking, warm hot water, Wi-Fi, TV, drinking water and fresh towels ready for a comfortable stay.",
      "Whether you are visiting with family, planning a calm weekend escape with your partner, or meeting friends in the hills, our goal is simple: help you feel relaxed and looked after from arrival to departure.",
    ],
    image: {
      src: "/images/property/facade-detail.webp",
      alt: "Porch and entrance detail of Immanuel Holidays Stay",
      width: 900,
      height: 900,
    },
  },
  hosts: {
    eyebrow: "PERSONAL HOSPITALITY",
    heading: "Reach real people, not automated desks",
    paragraphs: [
      "When you call or send a WhatsApp message to Immanuel Holidays Stay, you speak directly with our team in Vagamon. We gladly share route guidance, local sightseeing ideas, weather updates and stay details personally.",
      "Have a question before setting out on the hill drive? Reach us on +91 96056 05747 or +91 76077 82551—we are always glad to help you plan a smooth trip.",
    ],
    image: {
      src: "/images/vagamon/pine-forest.webp",
      alt: "Misty pine forest in Vagamon, Kerala",
      width: 1152,
      height: 864,
    },
  },
  values: {
    eyebrow: "WHY GUESTS VISIT",
    heading: "What makes a stay feel easy",
    items: [
      {
        id: "val-essentials",
        title: "Clean everyday comforts",
        description:
          "Parking, hot water, Wi-Fi, TV, drinking water and fresh towels provided so you can settle in right away.",
      },
      {
        id: "val-direct",
        title: "Direct host communication",
        description:
          "No third-party call centres or complicated forms—call or chat directly on WhatsApp whenever you need help.",
      },
      {
        id: "val-setting",
        title: "Peaceful Vagamon setting",
        description:
          "A calm base close to Vagamon's meadows, pine groves and misty hill viewpoints in Idukki district.",
      },
    ],
  },
  photoStrip: [
    {
      src: "/images/property/exterior-evening.webp",
      alt: "Evening exterior view of Immanuel Holidays Stay in Vagamon",
      width: 1024,
      height: 768,
    },
    {
      src: "/images/vagamon/meadows-sunrise.webp",
      alt: "Sunlit rolling green meadows of Vagamon",
      width: 1344,
      height: 756,
    },
    {
      src: "/images/vagamon/pine-forest.webp",
      alt: "Tall pine trees in morning mist at Vagamon",
      width: 1152,
      height: 864,
    },
    {
      src: "/images/vagamon/misty-hills-panorama.webp",
      alt: "Misty highland panorama in Vagamon, Idukki",
      width: 1344,
      height: 756,
    },
  ],
  closingCta: {
    eyebrow: "GET IN TOUCH",
    heading: "Planning a trip to Vagamon soon?",
    body: "Message us on WhatsApp or call directly for stay information, directions and local advice.",
    primaryLabel: "Chat on WhatsApp",
    secondaryLabel: "Contact details",
  },
  status: "published",
};
