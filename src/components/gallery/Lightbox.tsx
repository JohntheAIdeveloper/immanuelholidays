"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import type { ImageRef } from "@/types/domain";

interface LightboxProps {
  images: ImageRef[];
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  const total = images.length;
  const active = images[currentIndex];

  useEffect(() => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        onChangeIndex((currentIndex + 1) % total);
      } else if (event.key === "ArrowLeft" && total > 1) {
        event.preventDefault();
        onChangeIndex((currentIndex - 1 + total) % total);
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
      triggerRef.current?.focus();
    };
  }, [currentIndex, onClose, onChangeIndex, total]);

  if (!active) return null;

  const goPrev = () => onChangeIndex((currentIndex - 1 + total) % total);
  const goNext = () => onChangeIndex((currentIndex + 1) % total);

  return (
    <AnimatePresence>
      <m.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Image lightbox: ${currentIndex + 1} of ${total}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReduced ? 0 : 0.2 }}
        className="fixed inset-0 z-50 flex flex-col bg-forest-900/95 text-paper shadow-[var(--shadow-overlay)]"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || total <= 1) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          touchStartX.current = null;
          if (delta > 50) goPrev();
          if (delta < -50) goNext();
        }}
      >
        <div className="flex items-center justify-between px-5 py-4 md:px-8">
          <p className="text-sm font-medium text-beige-200" aria-live="polite">
            {currentIndex + 1} / {total}
          </p>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-moss-300/50 text-paper transition-colors hover:bg-paper/10 cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center px-4 pb-6 md:px-16">
          {total > 1 ? (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[999px] border border-moss-300/50 bg-forest-900/80 text-paper transition-colors hover:bg-forest-700 md:left-6 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          ) : null}

          <figure className="flex max-h-[78vh] w-full max-w-5xl flex-col items-center gap-4">
            <div className="relative flex h-[60vh] w-full items-center justify-center md:h-[70vh]">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                quality={85}
                className="object-contain"
              />
            </div>
            {active.caption ? (
              <figcaption className="text-center text-sm text-beige-200">
                <PlaceholderText text={active.caption} tone="light" />
              </figcaption>
            ) : null}
          </figure>

          {total > 1 ? (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[999px] border border-moss-300/50 bg-forest-900/80 text-paper transition-colors hover:bg-forest-700 md:right-6 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </m.div>
    </AnimatePresence>
  );
}
