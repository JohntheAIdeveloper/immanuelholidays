import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { RoomCard } from "@/components/rooms/RoomCard";
import { Reveal } from "@/components/motion/Reveal";
import type { HomePageContent, Room } from "@/types/domain";

interface RoomsPreviewProps {
  copy: HomePageContent["roomsPreview"];
  rooms: Room[];
}

export function RoomsPreview({ copy, rooms }: RoomsPreviewProps) {
  return (
    <Section tone="beige">
      <Container>
        <Reveal className="flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionHeading eyebrow={copy.eyebrow} title={copy.heading} />
              <p className="mt-3 text-sm text-mist">{copy.ratesNote}</p>
            </div>
            <Link
              href="/rooms"
              className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-semibold text-forest-700 underline underline-offset-8 transition-colors hover:text-forest-500"
            >
              <span>{copy.viewAllLabel}</span>
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>

          {rooms.length === 0 ? (
            <div className="flex flex-col items-start gap-4 rounded-[2px] border border-beige-300 bg-paper p-8">
              <p className="font-display text-2xl text-forest-700">
                Contact us for accommodation details
              </p>
              <p className="max-w-lg text-sm text-mist">
                Our team will share available room categories and current rates
                directly on WhatsApp.
              </p>
              <ButtonLink href="/booking-enquiry" variant="primary" pill>
                <MessageCircle
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>Enquire on WhatsApp</span>
              </ButtonLink>
            </div>
          ) : (
            <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-3">
              {rooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  className="w-[82vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
                />
              ))}
            </div>
          )}
        </Reveal>
      </Container>
    </Section>
  );
}
