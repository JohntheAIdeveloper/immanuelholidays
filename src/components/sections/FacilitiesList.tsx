import {
  Bath,
  Car,
  Droplets,
  Flame,
  Sparkles,
  Tv,
  Wifi,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { Reveal } from "@/components/motion/Reveal";
import type { Facility } from "@/types/domain";

interface FacilitiesListProps {
  eyebrow: string;
  heading: string;
  note?: string;
  facilities: Facility[];
  tone?: "paper" | "beige";
}

function getFacilityIcon(id: string) {
  switch (id) {
    case "fac-parking":
      return Car;
    case "fac-hot-water":
      return Flame;
    case "fac-wifi":
      return Wifi;
    case "fac-tv":
      return Tv;
    case "fac-water":
      return Droplets;
    case "fac-towel":
      return Bath;
    default:
      return Sparkles;
  }
}

export function FacilitiesList({
  eyebrow,
  heading,
  note,
  facilities,
  tone = "paper",
}: FacilitiesListProps) {
  if (facilities.length === 0) return null;

  return (
    <Section tone={tone} spacing="compact">
      <Container size="wide">
        <Reveal className="flex flex-col gap-10">
          <div className="max-w-2xl">
            <SectionHeading eyebrow={eyebrow} title={heading} />
            {note ? (
              <p className="mt-4 text-sm text-mist">
                <PlaceholderText text={note} />
              </p>
            ) : null}
          </div>

          <ul className="grid grid-cols-1 border-t border-beige-300 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
            {facilities.map((facility) => {
              const Icon = getFacilityIcon(facility.id);
              return (
                <li
                  key={facility.id}
                  className="flex items-start gap-4 border-b border-beige-300 py-6"
                >
                  <Icon
                    className="mt-1 h-5 w-5 shrink-0 text-brass-600"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-display text-2xl font-medium text-forest-700">
                      <PlaceholderText text={facility.label} />
                    </span>
                    {facility.description ? (
                      <span className="text-sm text-mist">
                        <PlaceholderText text={facility.description} />
                      </span>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
