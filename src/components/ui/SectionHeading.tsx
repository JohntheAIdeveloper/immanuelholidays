import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";
import { PlaceholderText } from "./PlaceholderText";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  lede?: string;
  as?: "h1" | "h2" | "h3";
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  as = "h2",
  tone = "dark",
  align = "left",
  className,
}: SectionHeadingProps) {
  const Tag = as;
  const headingClass =
    as === "h1" ? "type-h1" : as === "h2" ? "type-h2" : "type-h3";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow ? (
        <Eyebrow tone={tone === "light" ? "light" : "brass"}>{eyebrow}</Eyebrow>
      ) : null}
      <Tag
        className={cn(
          headingClass,
          tone === "light" ? "text-paper" : "text-forest-700"
        )}
      >
        <PlaceholderText text={title} tone={tone} />
      </Tag>
      {lede ? (
        <p
          className={cn(
            "type-lede",
            tone === "light" ? "text-beige-200" : "text-mist",
            align === "center" && "mx-auto"
          )}
        >
          <PlaceholderText text={lede} tone={tone} />
        </p>
      ) : null}
    </div>
  );
}
