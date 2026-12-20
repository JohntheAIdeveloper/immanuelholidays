import { WhatsAppBookingService } from "./whatsapp-service";
import type { BookingService } from "./types";

/**
 * Single booking-service seam.
 * Future backend integration (e.g. ApiBookingService) plugs in here behind
 * NEXT_PUBLIC_BOOKING_MODE === "api" without rewriting forms or pages.
 */
export const bookingService: BookingService = new WhatsAppBookingService();

export type {
  BookingService,
  EnquiryErrors,
  EnquiryField,
  EnquiryInput,
  EnquiryResult,
} from "./types";
export { buildEnquiryMessage, cleanText } from "./message-builder";
export {
  hasEnquiryErrors,
  sanitiseEnquiryPrefill,
  validateEnquiry,
} from "./validation";
