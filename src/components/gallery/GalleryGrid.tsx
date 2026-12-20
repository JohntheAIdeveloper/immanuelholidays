"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { cn } from "@/lib/cn";
import type { GalleryImage } from "@/types/domain";

const Lightbox = dynamic(
  () => import("./Lightbox").then((mod) => mod.Lightbox),
  { ssr: false }
);

interface GalleryGridProps {
  images: GalleryImage[];
  categories: string[];
}

export function GalleryGrid({ images, categories }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === "All"
      ? images
      : images.filter((img) => img.category === selectedCategory);

  const tabs = ["All", ...categories];

  return (
    <div className="flex flex-col gap-10">
      {/* Category filter tabs */}
      <div
        role="tablist"
        aria-label="Filter gallery by category"
        className="flex flex-wrap items-center gap-2.5 border-b border-beige-300 pb-5"
      >
        {tabs.map((tab) => {
          const isActive = selectedCategory === tab;
          return (
            <button
              key={tab}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(tab);
                setLightboxIndex(null);
              }}
              className={cn(
                "min-h-[44px] rounded-[999px] px-5 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer",
                isActive
                  ? "bg-forest-700 text-paper"
                  : "border border-beige-300 bg-paper text-forest-700 hover:bg-beige-100"
              )}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Masonry grid (2 cols mobile/tablet, 3 cols desktop) */}
      {filtered.length === 0 ? (
        <p className="rounded-[2px] border border-dashed border-beige-300 bg-beige-100 p-8 text-center text-sm text-mist">
          No photographs available in this category yet.
        </p>
      ) : (
        <div className="columns-2 gap-4 space-y-4 lg:columns-3 lg:gap-6 lg:space-y-6">
          {filtered.map((img, idx) => (
            <figure key={img.id} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open image: ${img.alt}`}
                className="group block w-full overflow-hidden rounded-[2px] bg-beige-200 text-left cursor-pointer"
              >
                <ResponsiveImage
                  image={img}
                  fill={false}
                  sizes="(min-width: 1024px) 32vw, 50vw"
                  imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </button>
              {img.caption ? (
                <figcaption className="mt-2 text-xs text-mist md:text-sm">
                  <PlaceholderText text={img.caption} />
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      )}

      {lightboxIndex !== null ? (
        <Lightbox
          images={filtered}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      ) : null}
    </div>
  );
}
