import { cn } from "@/lib/cn";
import { isPlaceholder } from "@/lib/placeholders";

interface PlaceholderTextProps {
  text: string;
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Renders [TBD: ...] tokens with a subtle dashed outline in preview/dev builds
 * so missing owner-supplied facts are unmistakable without breaking layout rhythm.
 */
export function PlaceholderText({
  text,
  tone = "dark",
  className,
}: PlaceholderTextProps) {
  if (!isPlaceholder(text)) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      data-placeholder="true"
      className={cn(
        "rounded-[2px] border border-dashed px-1",
        tone === "light"
          ? "border-beige-200/65 bg-paper/10 text-paper"
          : "border-brass-600/55 bg-beige-100/80 text-forest-900",
        className
      )}
    >
      {text}
    </span>
  );
}
