"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyButton({
  text,
  label = "Copy message",
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Button
      variant="secondary"
      onClick={handleCopy}
      className={className}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check
            className="h-4 w-4 text-success-700"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </Button>
  );
}
