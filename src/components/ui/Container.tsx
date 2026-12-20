import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  children: ReactNode;
  size?: "default" | "wide" | "prose";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ContainerProps["size"]>, string> = {
  default: "max-w-[80rem]",
  wide: "max-w-[70rem]",
  prose: "max-w-[42.5rem]",
};

export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 md:px-8 lg:px-12",
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </div>
  );
}
