import Link from "next/link";
import type { ReactNode } from "react";
import { getButtonClasses, type ButtonVariant } from "./Button";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  pill?: boolean;
  external?: boolean;
  ariaLabel?: string;
  className?: string;
  onClick?: () => void;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  pill = false,
  external = false,
  ariaLabel,
  className,
  onClick,
}: ButtonLinkProps) {
  const classes = getButtonClasses(variant, pill, className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
