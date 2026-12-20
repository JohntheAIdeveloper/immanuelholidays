import { cn } from "@/lib/cn";

interface DividerProps {
  tone?: "light" | "dark";
  className?: string;
}

export function Divider({ tone = "light", className }: DividerProps) {
  return (
    <hr
      aria-hidden="true"
      className={cn(
        "border-0 border-t",
        tone === "light" ? "border-beige-300" : "border-moss-300/35",
        className
      )}
    />
  );
}
