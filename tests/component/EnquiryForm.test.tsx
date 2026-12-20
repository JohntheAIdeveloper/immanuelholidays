import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EnquiryForm } from "@/components/booking/EnquiryForm";
import type { Phone, Room } from "@/types/domain";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams("room=garden-suite&adults=3"),
}));

const MOCK_PHONES: Phone[] = [
  {
    id: "phone-1",
    label: "Primary line",
    display: "+91 96056 05747",
    e164: "+919605605747",
    whatsapp: true,
    primary: true,
  },
  {
    id: "phone-2",
    label: "Alternate line",
    display: "+91 76077 82551",
    e164: "+917607782551",
    whatsapp: true,
  },
];

const MOCK_ROOMS: Room[] = [
  {
    id: "room-001",
    slug: "garden-suite",
    name: "Garden Suite",
    summary: "Quiet garden room",
    description: ["Quiet garden room"],
    capacity: { adults: 2, children: 1, maxGuests: 3 },
    bedConfiguration: "Queen bed",
    sizeSqFt: 350,
    viewDescription: "Garden",
    facilityIds: [],
    images: [],
    priceFrom: null,
    featured: true,
    order: 1,
    status: "published",
  },
];

describe("EnquiryForm", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("prefills room and adults from query string and validates required fields", async () => {
    const user = userEvent.setup();
    render(
      <EnquiryForm
        rooms={MOCK_ROOMS}
        phones={MOCK_PHONES}
        primaryWhatsAppE164="+919605605747"
      />
    );

    expect(screen.getByLabelText(/room preference/i)).toHaveValue("garden-suite");
    expect(screen.getByRole("spinbutton", { name: /^adults/i })).toHaveValue(3);

    await user.click(screen.getByRole("button", { name: /send on whatsapp/i }));
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getAllByText(/please enter your name/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/enter a valid phone number/i).length).toBeGreaterThan(0);
  });

  it("opens WhatsApp URL synchronously for the chosen business contact and renders fallback block", async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, "open").mockReturnValue({} as Window);

    render(
      <EnquiryForm
        rooms={MOCK_ROOMS}
        phones={MOCK_PHONES}
        primaryWhatsAppE164="+919605605747"
      />
    );

    await user.type(screen.getByLabelText(/guest name/i), "Kiran Thomas");
    await user.type(screen.getByLabelText(/phone number/i), "+91 98450 11223");
    await user.type(screen.getByLabelText(/special requests/i), "Early check-in if possible");
    await user.click(screen.getByRole("radio", { name: /\+91 76077 82551/ }));

    await user.click(screen.getByRole("button", { name: /send on whatsapp/i }));

    expect(openSpy).toHaveBeenCalledTimes(1);
    const openedUrl = openSpy.mock.calls[0]?.[0] as string;
    expect(openedUrl.startsWith("https://wa.me/917607782551?text=")).toBe(true);
    const decoded = decodeURIComponent(openedUrl.split("?text=")[1] ?? "");
    expect(decoded).toContain("Name: Kiran Thomas");
    expect(decoded).toContain("Room preference: Garden Suite");
    expect(decoded).toContain("Special requests: Early check-in if possible");

    expect(screen.getByTestId("whatsapp-fallback")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /copy message/i })).toBeInTheDocument();
  });
});
