import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "light" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  pill?: boolean;
  children: ReactNode;
}

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  pill = false,
  className?: string
) {
  const base =
    "inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-[0.9375rem] font-semibold leading-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-600 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

  const variants: Record<ButtonVariant, string> = {
    primary: "bg-forest-700 text-paper hover:bg-forest-500",
    secondary:
      "border border-forest-700 bg-transparent text-forest-700 hover:bg-forest-700 hover:text-paper",
    light:
      "bg-paper text-forest-900 hover:bg-beige-100 border border-paper",
    ghost:
      "bg-transparent text-forest-700 underline underline-offset-4 hover:text-forest-500 px-0 min-h-[44px]",
  };

  return cn(
    base,
    variants[variant],
    pill ? "rounded-[999px]" : "rounded-[2px]",
    className
  );
}

export function Button({
  variant = "primary",
  pill = false,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses(variant, pill, className)}
      {...rest}
    >
      {children}
    </button>
  );
}
