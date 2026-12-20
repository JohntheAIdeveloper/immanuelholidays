import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface EyebrowProps {
  children: ReactNode;
  tone?: "brass" | "light";
  className?: string;
}

export function Eyebrow({ children, tone = "brass", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "type-eyebrow",
        tone === "brass" ? "text-brass-600" : "text-beige-200",
        className
      )}
    >
      {children}
    </p>
  );
}
