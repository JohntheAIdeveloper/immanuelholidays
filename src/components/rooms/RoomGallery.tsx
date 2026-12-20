"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import type { ImageRef } from "@/types/domain";

const Lightbox = dynamic(
  () => import("@/components/gallery/Lightbox").then((mod) => mod.Lightbox),
  { ssr: false }
);

interface RoomGalleryProps {
  images: ImageRef[];
  roomName: string;
}

export function RoomGallery({ images, roomName }: RoomGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="flex aspect-[16/9] w-full items-center justify-center rounded-[2px] border border-dashed border-beige-300 bg-beige-200 px-6 text-center text-sm text-mist">
        Photo – [TBD: photographs for {roomName}]
      </div>
    );
  }

  const main = images[0]!;
  const thumbs = images.slice(1, 5);

  return (
    <>
      {/* Desktop mosaic */}
      <div className="hidden gap-3 md:grid md:grid-cols-12">
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          aria-label={`Open full view of ${main.alt}`}
          className={`group relative overflow-hidden rounded-[2px] bg-beige-200 text-left cursor-pointer ${
            thumbs.length > 0 ? "md:col-span-8" : "md:col-span-12"
          }`}
        >
          <ResponsiveImage
            image={main}
            sizes={thumbs.length > 0 ? "64vw" : "100vw"}
            priority
            aspectClass="aspect-[4/3]"
            imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </button>

        {thumbs.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 md:col-span-4">
            {thumbs.map((img, idx) => (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx + 1)}
                aria-label={`Open full view of ${img.alt}`}
                className="group relative overflow-hidden rounded-[2px] bg-beige-200 text-left cursor-pointer"
              >
                <ResponsiveImage
                  image={img}
                  sizes="32vw"
                  aspectClass="aspect-[4/3]"
                  imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Mobile swipeable strip with dots */}
      <div className="md:hidden">
        <div
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto"
          onScroll={(e) => {
            const el = e.currentTarget;
            const width = el.clientWidth || 1;
            setMobileIndex(Math.round(el.scrollLeft / width));
          }}
        >
          {images.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open photo ${idx + 1} of ${images.length}`}
              className="w-full shrink-0 snap-center cursor-pointer"
            >
              <ResponsiveImage
                image={img}
                sizes="100vw"
                priority={idx === 0}
                aspectClass="aspect-[4/3]"
              />
            </button>
          ))}
        </div>

        {images.length > 1 ? (
          <div className="mt-3 flex items-center justify-center gap-2" aria-hidden="true">
            {images.map((img, idx) => (
              <span
                key={`${img.src}-dot-${idx}`}
                className={`h-1.5 rounded-[999px] transition-all ${
                  idx === mobileIndex ? "w-5 bg-forest-700" : "w-1.5 bg-beige-300"
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>

      {images.length > 1 ? (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="text-sm font-medium text-forest-700 underline underline-offset-4 hover:text-forest-500 cursor-pointer"
          >
            View all {images.length} photos
          </button>
        </div>
      ) : null}

      {activeIndex !== null ? (
        <Lightbox
          images={images}
          currentIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChangeIndex={setActiveIndex}
        />
      ) : null}
    </>
  );
}
