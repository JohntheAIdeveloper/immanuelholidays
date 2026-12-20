import Image from "next/image";
import { cn } from "@/lib/cn";
import type { ImageRef } from "@/types/domain";

interface ResponsiveImageProps {
  image: ImageRef;
  sizes: string;
  priority?: boolean;
  fill?: boolean;
  aspectClass?: string;
  className?: string;
  imageClassName?: string;
  quality?: 70 | 75 | 85;
}

const DEFAULT_BLUR_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAADCAIAAAA7ljmRAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAIElEQVQI12N8/vK1j58vCwMDAwMDA8PvX78YGJgZGAAAY6kF2dU+z3oAAAAASUVORK5CYII=";

export function ResponsiveImage({
  image,
  sizes,
  priority = false,
  fill = true,
  aspectClass = "aspect-[4/3]",
  className,
  imageClassName,
  quality = 75,
}: ResponsiveImageProps) {
  if (!fill) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        quality={quality}
        placeholder="blur"
        blurDataURL={image.blurDataURL ?? DEFAULT_BLUR_DATA_URL}
        className={cn("h-auto w-full rounded-[2px] bg-beige-200 object-cover", imageClassName)}
      />
    );
  }

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[2px] bg-beige-200",
        aspectClass,
        className
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        quality={quality}
        placeholder="blur"
        blurDataURL={image.blurDataURL ?? DEFAULT_BLUR_DATA_URL}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
