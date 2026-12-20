"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import { DEFAULT_GENERIC_WHATSAPP_MESSAGE } from "@/config/constants";
import type { NavigationConfig, Phone as PhoneType } from "@/types/domain";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  navigation: NavigationConfig;
  phones: PhoneType[];
  primaryWhatsAppE164: string;
  businessName: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({
  open,
  onClose,
  navigation,
  phones,
  primaryWhatsAppE164,
  businessName,
  triggerRef,
}: MobileMenuProps) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const triggerElement = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerElement?.focus();
    };
  }, [open, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          ref={dialogRef}
          id="mobile-navigation-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col bg-paper text-ink shadow-[var(--shadow-overlay)] lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-beige-300 px-5 py-4">
            <Link
              href="/"
              onClick={onClose}
              className="font-display text-xl font-semibold tracking-tight text-forest-700"
            >
              {businessName}
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-beige-300 text-forest-700 transition-colors hover:bg-beige-100 cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-8"
          >
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  href="/"
                  onClick={onClose}
                  aria-current={pathname === "/" ? "page" : undefined}
                  className={cn(
                    "block py-2 font-display text-[2rem] leading-tight transition-colors",
                    pathname === "/"
                      ? "text-brass-600"
                      : "text-forest-700 hover:text-forest-500"
                  )}
                >
                  Home
                </Link>
              </li>
              {navigation.header.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "block py-2 font-display text-[2rem] leading-tight transition-colors",
                        isActive
                          ? "text-brass-600"
                          : "text-forest-700 hover:text-forest-500"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 flex flex-col gap-5 border-t border-beige-300 pt-6">
              <div className="flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(
                    primaryWhatsAppE164,
                    DEFAULT_GENERIC_WHATSAPP_MESSAGE
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  aria-label="Chat with Immanuel Holidays Stay on WhatsApp"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[999px] bg-forest-700 px-6 py-3 text-[0.9375rem] font-semibold text-paper transition-colors hover:bg-forest-500"
                >
                  <MessageCircle
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{navigation.primaryCtaLabel}</span>
                </a>
              </div>

              <div className="flex flex-col gap-2">
                <p className="type-eyebrow text-brass-600">Call us</p>
                {phones.map((phone) => (
                  <a
                    key={phone.id}
                    href={buildTelHref(phone.e164)}
                    aria-label={`Call ${phone.display}`}
                    className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-medium text-forest-700 hover:text-forest-500"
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
          </nav>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
