export const BOOKING_LIMITS = {
  minAdults: 1,
  maxAdults: 20,
  minChildren: 0,
  maxChildren: 20,
  minRooms: 1,
  maxRooms: 10,
  maxNights: 30,
  nameMinLength: 2,
  nameMaxLength: 60,
  phoneMinDigits: 8,
  phoneMaxDigits: 15,
  messageMaxLength: 500,
  messageCounterThreshold: 400,
  maxWhatsAppUrlLength: 1800,
} as const;

export const SITE_TIMEZONE = "Asia/Kolkata";

export const DEFAULT_GENERIC_WHATSAPP_MESSAGE =
  "Hello Immanuel Holidays Stay, I would like to know more about staying with you.";

export const STICKY_BAR_HEIGHT_PX = 64;
