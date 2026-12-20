"use client";

import { MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyButton } from "./CopyButton";
import { buildTelHref } from "@/lib/whatsapp";
import type { Phone as PhoneType } from "@/types/domain";

interface WhatsAppFallbackProps {
  messageText: string;
  whatsappUrl: string;
  selectedPhone: PhoneType;
  allPhones: PhoneType[];
}

export function WhatsAppFallback({
  messageText,
  whatsappUrl,
  selectedPhone,
  allPhones,
}: WhatsAppFallbackProps) {
  return (
    <section
      aria-label="WhatsApp message fallback"
      data-testid="whatsapp-fallback"
      className="mt-10 rounded-[2px] border border-forest-700/30 bg-beige-100 p-6 md:p-8"
    >
      <div className="flex flex-col gap-5">
        <div>
          <p className="type-eyebrow text-brass-600">Enquiry ready</p>
          <h2 className="mt-2 font-display text-2xl font-medium text-forest-700 md:text-3xl">
            WhatsApp didn&apos;t open? Send it manually.
          </h2>
          <p className="mt-2 text-sm text-mist">
            Your enquiry has been prepared for{" "}
            <strong className="text-ink">{selectedPhone.display}</strong>.
            Remember, rooms are not reserved until our team replies and confirms
            availability.
          </p>
        </div>

        <pre className="whitespace-pre-wrap rounded-[2px] border border-beige-300 bg-paper p-4 font-body text-sm leading-relaxed text-ink">
          {messageText}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href={whatsappUrl} variant="primary" pill external>
            <MessageCircle
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Open WhatsApp again</span>
          </ButtonLink>
          <CopyButton text={messageText} />
        </div>

        <div className="border-t border-beige-300 pt-4">
          <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-mist uppercase">
            Or call us directly
          </p>
          <div className="flex flex-wrap gap-5">
            {allPhones.map((phone) => (
              <a
                key={phone.id}
                href={buildTelHref(phone.e164)}
                aria-label={`Call ${phone.display}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-forest-700 underline underline-offset-4 hover:text-forest-500"
              >
                <Phone
                  className="h-4 w-4 text-brass-600"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{phone.display}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
