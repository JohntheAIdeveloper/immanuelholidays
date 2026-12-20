"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import { DEFAULT_GENERIC_WHATSAPP_MESSAGE } from "@/config/constants";

interface StickyCtaBarProps {
  primaryPhoneE164: string;
  primaryPhoneDisplay: string;
}

/**
 * Persistent mobile bottom bar with direct WhatsApp and Call actions.
 * Hidden when the virtual keyboard is open.
 */
export function StickyCtaBar({
  primaryPhoneE164,
  primaryPhoneDisplay,
}: StickyCtaBarProps) {
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;

    const handleResize = () => {
      const shrink = window.innerHeight - viewport.height;
      setKeyboardOpen(shrink > 150);
    };

    viewport.addEventListener("resize", handleResize);
    return () => viewport.removeEventListener("resize", handleResize);
  }, []);

  if (keyboardOpen) {
    return null;
  }

  return (
    <div
      data-testid="mobile-sticky-bar"
      className="fixed right-0 bottom-0 left-0 z-30 border-t border-beige-300 bg-paper px-4 py-2 lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={buildWhatsAppUrl(
            primaryPhoneE164,
            DEFAULT_GENERIC_WHATSAPP_MESSAGE
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp at ${primaryPhoneDisplay}`}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[999px] bg-forest-700 px-4 text-sm font-semibold text-paper transition-colors hover:bg-forest-500"
        >
          <MessageCircle
            className="h-4 w-4"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>WhatsApp</span>
        </a>
        <a
          href={buildTelHref(primaryPhoneE164)}
          aria-label={`Call ${primaryPhoneDisplay}`}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] border border-forest-700 bg-paper px-4 text-sm font-semibold text-forest-700 transition-colors hover:bg-beige-100"
        >
          <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>
    </div>
  );
}
