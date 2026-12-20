import type { Metadata } from "next";
import { env } from "@/config/env";
import type { ImageRef } from "@/types/domain";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: ImageRef | null;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const fullTitle = absoluteTitle
    ? title
    : `${title} | Immanuel Holidays Stay`;

  const ogImages = image
    ? [
        {
          url: image.src,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ]
    : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    robots: env.isProduction
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalPath,
      siteName: "Immanuel Holidays Stay",
      locale: "en_IN",
      type,
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [image.src] } : {}),
    },
  };
}
