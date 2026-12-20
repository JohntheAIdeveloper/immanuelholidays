import { MessageCircle } from "lucide-react";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { formatRoomCapacity } from "./RoomCard";
import type { Facility, Room } from "@/types/domain";

interface RoomRowProps {
  room: Room;
  facilities: Facility[];
  flip?: boolean;
}

export function RoomRow({ room, facilities, flip = false }: RoomRowProps) {
  const primaryImage = room.images[0];
  const capacityText = formatRoomCapacity(room);

  return (
    <article className="grid grid-cols-1 items-center gap-8 border-b border-beige-300 py-12 first:pt-0 last:border-b-0 lg:grid-cols-12 lg:gap-14 lg:py-16">
      <div className={flip ? "lg:order-2 lg:col-span-7" : "lg:order-1 lg:col-span-7"}>
        {primaryImage ? (
          <ResponsiveImage
            image={primaryImage}
            sizes="(min-width: 1024px) 56vw, 100vw"
            aspectClass="aspect-[4/3] lg:aspect-[3/2]"
          />
        ) : (
          <div className="flex aspect-[3/2] w-full items-center justify-center rounded-[2px] border border-dashed border-beige-300 bg-beige-200 px-6 text-sm text-mist">
            Photo – [TBD: room image]
          </div>
        )}
      </div>

      <div
        className={
          flip
            ? "flex flex-col gap-5 lg:order-1 lg:col-span-5"
            : "flex flex-col gap-5 lg:order-2 lg:col-span-5"
        }
      >
        <div className="flex flex-col gap-2">
          <h2 className="type-h2 text-forest-700">
            <PlaceholderText text={room.name} />
          </h2>
          {capacityText || room.bedConfiguration || room.sizeSqFt ? (
            <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-mist">
              {capacityText ? <span>{capacityText}</span> : null}
              {room.bedConfiguration ? (
                <span>
                  <PlaceholderText text={room.bedConfiguration} />
                </span>
              ) : null}
              {room.sizeSqFt ? <span>{room.sizeSqFt} sq ft</span> : null}
            </p>
          ) : null}
        </div>

        <p className="leading-relaxed text-ink/90">
          <PlaceholderText text={room.summary} />
        </p>

        {facilities.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {facilities.slice(0, 4).map((fac) => (
              <li
                key={fac.id}
                className="rounded-[999px] border border-beige-300 bg-beige-100 px-3 py-1 text-xs text-forest-700"
              >
                <PlaceholderText text={fac.label} />
              </li>
            ))}
          </ul>
        ) : null}

        {room.priceFrom ? (
          <p className="text-base font-semibold text-forest-700">
            From ₹{room.priceFrom.amountInr.toLocaleString("en-IN")} /{" "}
            {room.priceFrom.unit}
          </p>
        ) : (
          <p className="text-sm text-mist">Rates and availability on request</p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <ButtonLink
            href={`/rooms/${room.slug}`}
            variant="secondary"
            ariaLabel={`View room details for ${room.name}`}
          >
            View room
          </ButtonLink>
          <ButtonLink
            href={`/booking-enquiry?room=${encodeURIComponent(room.slug)}`}
            variant="primary"
            pill
          >
            <MessageCircle
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Enquire</span>
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
