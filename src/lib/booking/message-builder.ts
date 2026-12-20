import { BOOKING_LIMITS } from "@/config/constants";
import { formatDisplayDate, nightsBetween } from "@/lib/dates";
import type { EnquiryInput } from "./types";

/**
 * Strips control characters, collapses repeated whitespace, trims and truncates.
 */
export function cleanText(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r?\n+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Formats a structured WhatsApp enquiry message.
 * Never claims availability or confirms a booking.
 */
export function buildEnquiryMessage(
  input: EnquiryInput,
  resolvedRoomName?: string
): string {
  const nights = nightsBetween(input.checkIn, input.checkOut);
  const safeName = cleanText(input.name, BOOKING_LIMITS.nameMaxLength);
  const safePhone = cleanText(input.phone, 20);
  const safeMessage = input.message
    ? cleanText(input.message, BOOKING_LIMITS.messageMaxLength)
    : "";

  const roomLabel = resolvedRoomName?.trim()
    ? cleanText(resolvedRoomName, 100)
    : "No preference";

  const lines: string[] = [
    "Hello Immanuel Holidays Stay,",
    "I would like to enquire about a stay.",
    "",
    `Name: ${safeName}`,
    ...(safePhone ? [`Phone: ${safePhone}`] : []),
    `Check-in: ${formatDisplayDate(input.checkIn)}`,
    `Check-out: ${formatDisplayDate(input.checkOut)}`,
    ...(nights > 0 ? [`Nights: ${nights}`] : []),
    `Guests: ${input.adults} adult(s), ${input.children} child(ren)`,
    `Rooms: ${input.roomCount}`,
    `Room preference: ${roomLabel}`,
    ...(safeMessage ? [`Special requests: ${safeMessage}`] : []),
    "",
    "Please share availability and rates.",
    "Sent from the website enquiry form.",
  ];

  return lines.join("\n");
}
