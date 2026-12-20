import type { ContactPageContent } from "@/types/domain";

export const contactPageContent: ContactPageContent = {
  eyebrow: "CONTACT",
  heading: "Speak with us directly",
  lede: "Reach Immanuel Holidays Stay in Vagamon, Idukki, Kerala directly by phone or WhatsApp for stay information, route directions and local travel tips.",
  phonesHeading: "Phone & WhatsApp",
  addressHeading: "Location",
  hoursHeading: "Arrival & contact note",
  howToReach: {
    eyebrow: "DIRECTIONS",
    heading: "How to reach Vagamon",
    items: [
      {
        id: "reach-exact",
        label: "Exact pin & landmark",
        detail:
          "Message us on WhatsApp or call before starting your climb so we can share the clearest route and live arrival directions directly.",
      },
      {
        id: "reach-road",
        label: "By road",
        detail:
          "Vagamon is well connected by scenic hill roads through Idukki and Kottayam districts. Plan daylight driving if you are new to ghat roads.",
      },
      {
        id: "reach-transit",
        label: "Rail & airport",
        detail:
          "Travellers commonly arrive via nearby Kerala rail stations or Cochin International Airport and continue to Vagamon by cab or bus.",
      },
    ],
  },
  enquiryCta: {
    eyebrow: "DIRECT WHATSAPP",
    heading: "Start a quick conversation",
    body: "Have questions about directions, weather or planning your stay? Send us a message on WhatsApp and our team will reply personally.",
    buttonLabel: "Chat on WhatsApp",
  },
  mapImage: {
    src: "/images/vagamon/location-card.png",
    alt: "Map illustration for Immanuel Holidays Stay in Vagamon, Idukki, Kerala 685503",
    width: 1200,
    height: 900,
  },
  status: "published",
};
