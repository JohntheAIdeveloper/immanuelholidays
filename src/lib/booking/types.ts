export interface EnquiryInput {
  name: string;
  phone: string;
  checkIn: string; // ISO YYYY-MM-DD
  checkOut: string; // ISO YYYY-MM-DD
  adults: number;
  children: number;
  roomCount: number;
  roomSlug?: string;
  roomName?: string;
  message?: string;
  targetPhoneE164: string;
}

export type EnquiryField =
  | "name"
  | "phone"
  | "checkIn"
  | "checkOut"
  | "adults"
  | "children"
  | "roomCount"
  | "roomSlug"
  | "message"
  | "targetPhoneE164";

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryResult =
  | {
      kind: "whatsapp";
      url: string;
      messageText: string;
      targetPhoneE164: string;
    }
  | {
      kind: "submitted";
      reference: string;
    };

export interface BookingService {
  submitEnquiry(input: EnquiryInput): Promise<EnquiryResult>;
  submitEnquirySync(input: EnquiryInput): EnquiryResult;
}
