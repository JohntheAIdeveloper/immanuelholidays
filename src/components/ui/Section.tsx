import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionProps {
  children: ReactNode;
  tone?: "paper" | "beige" | "forest" | "forest-dark";
  spacing?: "default" | "compact" | "none";
  id?: string;
  className?: string;
  ariaLabel?: string;
}

const TONE_CLASSES: Record<NonNullable<SectionProps["tone"]>, string> = {
  paper: "bg-paper text-ink",
  beige: "bg-beige-100 text-ink",
  forest: "bg-forest-700 text-paper",
  "forest-dark": "bg-forest-900 text-paper",
};

const SPACING_CLASSES: Record<NonNullable<SectionProps["spacing"]>, string> = {
  default: "py-[4.5rem] md:py-[7rem] lg:py-[10rem]",
  compact: "py-14 md:py-20 lg:py-24",
  none: "",
};

export function Section({
  children,
  tone = "paper",
  spacing = "default",
  id,
  className,
  ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(TONE_CLASSES[tone], SPACING_CLASSES[spacing], className)}
    >
      {children}
    </section>
  );
}
