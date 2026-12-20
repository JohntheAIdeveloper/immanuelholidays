import { MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Phone as PhoneType, Room } from "@/types/domain";

interface RoomEnquiryCardProps {
  room: Room;
  phones: PhoneType[];
  primaryWhatsAppE164: string;
}

export function RoomEnquiryCard({
  room,
  phones,
  primaryWhatsAppE164,
}: RoomEnquiryCardProps) {
  const directMessage = `Hello Immanuel Holidays Stay, I would like to know more about staying with you. I am interested in ${room.name}.`;

  return (
    <aside className="rounded-[2px] border border-beige-300 bg-beige-100 p-6 md:p-7">
      <div className="flex flex-col gap-5">
        <div>
          <p className="type-eyebrow text-brass-600">Enquiry</p>
          <h2 className="mt-2 font-display text-2xl font-medium text-forest-700">
            <PlaceholderText text={room.name} />
          </h2>
          {room.priceFrom ? (
            <p className="mt-2 text-base font-semibold text-forest-700">
              From ₹{room.priceFrom.amountInr.toLocaleString("en-IN")} /{" "}
              {room.priceFrom.unit}
            </p>
          ) : (
            <p className="mt-2 text-sm text-mist">
              Rates and availability on request via WhatsApp.
            </p>
          )}
        </div>

        <p className="text-sm leading-relaxed text-ink/85">
          Share your dates and guest count to request availability. Sending an
          enquiry does not confirm a reservation.
        </p>

        <div className="flex flex-col gap-3">
          <ButtonLink
            href={`/booking-enquiry?room=${encodeURIComponent(room.slug)}`}
            variant="primary"
            pill
            className="w-full"
          >
            <MessageCircle
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Enquire about this room</span>
          </ButtonLink>

          <ButtonLink
            href={buildWhatsAppUrl(primaryWhatsAppE164, directMessage)}
            variant="secondary"
            external
            ariaLabel={`Quick WhatsApp chat about ${room.name}`}
            className="w-full"
          >
            Quick WhatsApp chat
          </ButtonLink>
        </div>

        <div className="border-t border-beige-300 pt-4">
          <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-mist uppercase">
            Or call directly
          </p>
          <ul className="flex flex-col gap-1.5">
            {phones.map((phone) => (
              <li key={phone.id}>
                <a
                  href={buildTelHref(phone.e164)}
                  aria-label={`Call ${phone.display}`}
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-forest-700 hover:text-forest-500"
                >
                  <Phone
                    className="h-4 w-4 text-brass-600"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{phone.display}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
