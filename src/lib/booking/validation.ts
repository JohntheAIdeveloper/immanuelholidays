import { BOOKING_LIMITS } from "@/config/constants";
import { isValidIsoDate, nightsBetween, todayIsoInIndia } from "@/lib/dates";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { buildEnquiryMessage } from "./message-builder";
import type { EnquiryErrors, EnquiryInput } from "./types";

export function validateEnquiry(
  input: EnquiryInput,
  allowedPhoneE164s: string[],
  todayIso: string = todayIsoInIndia()
): EnquiryErrors {
  const errors: EnquiryErrors = {};

  const trimmedName = input.name.trim();
  if (
    trimmedName.length < BOOKING_LIMITS.nameMinLength ||
    trimmedName.length > BOOKING_LIMITS.nameMaxLength
  ) {
    errors.name = "Please enter your name (2 to 60 characters).";
  }

  const phoneDigits = input.phone.replace(/[\s+\-()]/g, "");
  if (!/^\d+$/.test(phoneDigits)) {
    errors.phone = "Enter a valid phone number with digits only.";
  } else if (
    phoneDigits.length < BOOKING_LIMITS.phoneMinDigits ||
    phoneDigits.length > BOOKING_LIMITS.phoneMaxDigits
  ) {
    errors.phone = "Enter a valid phone number (8 to 15 digits).";
  }

  if (!isValidIsoDate(input.checkIn) || input.checkIn < todayIso) {
    errors.checkIn = "Choose a check-in date from today onwards.";
  }

  if (!isValidIsoDate(input.checkOut)) {
    errors.checkOut = "Choose a valid check-out date.";
  } else if (isValidIsoDate(input.checkIn)) {
    const stayNights = nightsBetween(input.checkIn, input.checkOut);
    if (stayNights <= 0) {
      errors.checkOut = "Check-out must be after check-in.";
    } else if (stayNights > BOOKING_LIMITS.maxNights) {
      errors.checkOut = `Maximum enquiry length is ${BOOKING_LIMITS.maxNights} nights.`;
    }
  }

  if (
    !Number.isInteger(input.adults) ||
    input.adults < BOOKING_LIMITS.minAdults ||
    input.adults > BOOKING_LIMITS.maxAdults
  ) {
    errors.adults = "At least one adult is needed (1 to 20).";
  }

  if (
    !Number.isInteger(input.children) ||
    input.children < BOOKING_LIMITS.minChildren ||
    input.children > BOOKING_LIMITS.maxChildren
  ) {
    errors.children = "Enter 0 to 20 children.";
  }

  if (
    !Number.isInteger(input.roomCount) ||
    input.roomCount < BOOKING_LIMITS.minRooms ||
    input.roomCount > BOOKING_LIMITS.maxRooms
  ) {
    errors.roomCount = "Choose between 1 and 10 rooms.";
  }

  if (input.message && input.message.length > BOOKING_LIMITS.messageMaxLength) {
    errors.message = `Please keep your message under ${BOOKING_LIMITS.messageMaxLength} characters.`;
  }

  if (
    allowedPhoneE164s.length > 0 &&
    !allowedPhoneE164s.includes(input.targetPhoneE164)
  ) {
    errors.targetPhoneE164 = "Choose one of our listed WhatsApp numbers.";
  }

  const messageText = buildEnquiryMessage(input, input.roomName);
  const url = buildWhatsAppUrl(input.targetPhoneE164, messageText);
  if (url.length > BOOKING_LIMITS.maxWhatsAppUrlLength && !errors.message) {
    errors.message = "Please shorten your special requests message.";
  }

  return errors;
}

export function hasEnquiryErrors(errors: EnquiryErrors): boolean {
  return Object.keys(errors).length > 0;
}

/**
 * Safely parses prefill query parameters from /booking-enquiry.
 * Untrusted strings, scripts or unknown room slugs are ignored silently.
 */
export function sanitiseEnquiryPrefill(
  params: Record<string, string | string[] | undefined>,
  validRoomSlugs: Set<string>,
  todayIso: string = todayIsoInIndia()
): {
  roomSlug: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomCount: number;
} {
  const first = (key: string): string => {
    const val = params[key];
    return typeof val === "string" ? val.trim().slice(0, 64) : "";
  };

  const rawRoom = first("room");
  const roomSlug = validRoomSlugs.has(rawRoom) ? rawRoom : "";

  const rawCheckIn = first("checkin");
  const checkIn =
    isValidIsoDate(rawCheckIn) && rawCheckIn >= todayIso ? rawCheckIn : "";

  const rawCheckOut = first("checkout");
  const checkOut =
    isValidIsoDate(rawCheckOut) &&
    ((checkIn && nightsBetween(checkIn, rawCheckOut) > 0) ||
      (!checkIn && rawCheckOut > todayIso))
      ? rawCheckOut
      : "";

  const parseIntClamped = (
    raw: string,
    min: number,
    max: number,
    fallback: number
  ) => {
    if (!/^\d{1,2}$/.test(raw)) return fallback;
    const n = Number(raw);
    if (!Number.isInteger(n) || n < min || n > max) return fallback;
    return n;
  };

  return {
    roomSlug,
    checkIn,
    checkOut,
    adults: parseIntClamped(
      first("adults"),
      BOOKING_LIMITS.minAdults,
      BOOKING_LIMITS.maxAdults,
      2
    ),
    children: parseIntClamped(
      first("children"),
      BOOKING_LIMITS.minChildren,
      BOOKING_LIMITS.maxChildren,
      0
    ),
    roomCount: parseIntClamped(
      first("rooms"),
      BOOKING_LIMITS.minRooms,
      BOOKING_LIMITS.maxRooms,
      1
    ),
  };
}
