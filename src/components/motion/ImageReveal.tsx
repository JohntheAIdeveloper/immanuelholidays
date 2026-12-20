"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";

interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ImageReveal({ children, delay = 0, className }: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </m.div>
  );
}
