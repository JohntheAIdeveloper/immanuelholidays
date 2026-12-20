import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import type { Room } from "@/types/domain";

interface RoomCardProps {
  room: Room;
  className?: string;
}

export function formatRoomCapacity(room: Room): string | null {
  const { maxGuests, adults, children } = room.capacity;
  if (maxGuests !== null) {
    return `Up to ${maxGuests} ${maxGuests === 1 ? "guest" : "guests"}`;
  }
  if (adults !== null) {
    const childPart =
      children && children > 0
        ? `, ${children} ${children === 1 ? "child" : "children"}`
        : "";
    return `${adults} ${adults === 1 ? "adult" : "adults"}${childPart}`;
  }
  return null;
}

export function RoomCard({ room, className }: RoomCardProps) {
  const primaryImage = room.images[0];
  const capacityText = formatRoomCapacity(room);

  return (
    <article className={`flex flex-col gap-4 ${className ?? ""}`}>
      {primaryImage ? (
        <Link href={`/rooms/${room.slug}`} className="group block overflow-hidden rounded-[2px]">
          <ResponsiveImage
            image={primaryImage}
            sizes="(min-width: 1024px) 32vw, (min-width: 768px) 46vw, 85vw"
            aspectClass="aspect-[4/3]"
            imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>
      ) : (
        <div className="flex aspect-[4/3] w-full items-center justify-center rounded-[2px] border border-dashed border-beige-300 bg-beige-200 px-4 text-center text-sm text-mist">
          Photo – [TBD: room image]
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2">
        <h3 className="type-h3 text-forest-700">
          <Link
            href={`/rooms/${room.slug}`}
            className="underline-offset-4 transition-colors hover:text-forest-500 hover:underline"
          >
            <PlaceholderText text={room.name} />
          </Link>
        </h3>

        {capacityText ? (
          <p className="text-sm text-mist">{capacityText}</p>
        ) : null}

        {room.priceFrom ? (
          <p className="text-sm font-medium text-forest-700">
            From ₹{room.priceFrom.amountInr.toLocaleString("en-IN")} /{" "}
            {room.priceFrom.unit}
          </p>
        ) : (
          <p className="text-sm text-mist">Rates on request</p>
        )}

        <p className="line-clamp-2 text-[0.9375rem] leading-relaxed text-ink/85">
          <PlaceholderText text={room.summary} />
        </p>

        <div className="mt-auto pt-2">
          <Link
            href={`/rooms/${room.slug}`}
            aria-label={`View room details for ${room.name}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem] font-semibold text-forest-700 underline underline-offset-8 transition-colors hover:text-forest-500"
          >
            <span>View room</span>
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
