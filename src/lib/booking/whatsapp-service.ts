import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { buildEnquiryMessage } from "./message-builder";
import type { BookingService, EnquiryInput, EnquiryResult } from "./types";

export class WhatsAppBookingService implements BookingService {
  submitEnquirySync(input: EnquiryInput): EnquiryResult {
    const messageText = buildEnquiryMessage(input, input.roomName);
    const url = buildWhatsAppUrl(input.targetPhoneE164, messageText);
    return {
      kind: "whatsapp",
      url,
      messageText,
      targetPhoneE164: input.targetPhoneE164,
    };
  }

  async submitEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
    return this.submitEnquirySync(input);
  }
}
