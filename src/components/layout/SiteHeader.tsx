"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./MobileMenu";
import type { NavigationConfig, Phone } from "@/types/domain";

interface SiteHeaderProps {
  businessName: string;
  navigation: NavigationConfig;
  phones: Phone[];
  primaryWhatsAppE164: string;
}

export function SiteHeader({
  businessName,
  navigation,
  phones,
  primaryWhatsAppE164,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-40 transition-colors duration-200",
          isTransparent
            ? "bg-transparent text-paper"
            : "border-b border-beige-300 bg-paper text-ink"
        )}
      >
        <div className="mx-auto flex h-[4.5rem] w-full max-w-[80rem] items-center justify-between gap-4 px-5 md:px-8 lg:px-12">
          <Link
            href="/"
            className={cn(
              "font-display text-xl font-semibold tracking-tight whitespace-nowrap transition-colors md:text-[1.375rem]",
              isTransparent ? "text-paper" : "text-forest-700"
            )}
          >
            {businessName}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <ul className="flex items-center gap-7">
              {navigation.header.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "text-[0.9375rem] font-medium whitespace-nowrap underline-offset-8 transition-colors duration-150 hover:underline",
                        isTransparent
                          ? isActive
                            ? "text-paper underline"
                            : "text-paper/90 hover:text-paper"
                          : isActive
                            ? "text-forest-700 underline"
                            : "text-ink/85 hover:text-forest-700"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <a
              href={navigation.primaryCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Immanuel Holidays Stay on WhatsApp"
              className={cn(
                "inline-flex min-h-[44px] items-center gap-2 rounded-[999px] px-5 py-2.5 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors duration-150",
                isTransparent
                  ? "bg-paper text-forest-900 hover:bg-beige-100"
                  : "bg-forest-700 text-paper hover:bg-forest-500"
              )}
            >
              <MessageCircle
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{navigation.primaryCtaLabel}</span>
            </a>
          </nav>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-sheet"
            aria-label="Open navigation menu"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors lg:hidden cursor-pointer",
              isTransparent
                ? "border-paper/60 text-paper hover:bg-paper/10"
                : "border-beige-300 text-forest-700 hover:bg-beige-100"
            )}
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        navigation={navigation}
        phones={phones}
        primaryWhatsAppE164={primaryWhatsAppE164}
        businessName={businessName}
        triggerRef={triggerRef}
      />
    </>
  );
}
