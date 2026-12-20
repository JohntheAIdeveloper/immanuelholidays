import { describe, expect, it } from "vitest";
import {
  buildEnquiryMessage,
  hasEnquiryErrors,
  sanitiseEnquiryPrefill,
  validateEnquiry,
} from "@/lib/booking";
import {
  addDaysIso,
  formatDisplayDate,
  isValidIsoDate,
  nightsBetween,
} from "@/lib/dates";
import { isPlaceholder, findPlaceholderPaths } from "@/lib/placeholders";

const ALLOWED_PHONES = ["+919605605747", "+917607782551"];
const TODAY = "2026-12-20";

describe("date helpers", () => {
  it("handles month-ends and leap years accurately", () => {
    expect(nightsBetween("2026-12-30", "2027-01-02")).toBe(3);
    expect(nightsBetween("2028-02-28", "2028-03-01")).toBe(2);
    expect(nightsBetween("2027-02-28", "2027-03-01")).toBe(1);
  });

  it("validates ISO dates and rejects invalid calendar dates", () => {
    expect(isValidIsoDate("2028-02-29")).toBe(true);
    expect(isValidIsoDate("2027-02-29")).toBe(false);
    expect(isValidIsoDate("20-12-2026")).toBe(false);
  });

  it("adds days and formats dates unambiguously", () => {
    expect(addDaysIso("2026-12-31", 1)).toBe("2027-01-01");
    expect(formatDisplayDate("2027-01-20")).toBe("20 Jan 2027");
  });
});

describe("booking message builder", () => {
  it("formats all fields and omits special requests when empty", () => {
    const msg = buildEnquiryMessage({
      name: "  Anita   Nair ",
      phone: "+91 98765 43210",
      checkIn: "2026-12-25",
      checkOut: "2026-12-28",
      adults: 2,
      children: 1,
      roomCount: 2,
      targetPhoneE164: "+919605605747",
    });

    expect(msg).toContain("Name: Anita Nair");
    expect(msg).toContain("Phone: +91 98765 43210");
    expect(msg).toContain("Check-in: 25 Dec 2026");
    expect(msg).toContain("Check-out: 28 Dec 2026");
    expect(msg).toContain("Nights: 3");
    expect(msg).toContain("Guests: 2 adult(s), 1 child(ren)");
    expect(msg).toContain("Rooms: 2");
    expect(msg).toContain("Room preference: No preference");
    expect(msg).not.toContain("Special requests:");
    expect(msg).toContain("Please share availability and rates.");
  });

  it("includes resolved room name and special requests when present", () => {
    const msg = buildEnquiryMessage(
      {
        name: "Rohan",
        phone: "9876543210",
        checkIn: "2026-12-25",
        checkOut: "2026-12-26",
        adults: 2,
        children: 0,
        roomCount: 1,
        message: "Late evening arrival\nnear 8pm",
        targetPhoneE164: "+917607782551",
      },
      "Valley Suite"
    );

    expect(msg).toContain("Room preference: Valley Suite");
    expect(msg).toContain("Special requests: Late evening arrival near 8pm");
  });
});

describe("booking validation", () => {
  it("accepts a valid enquiry", () => {
    const errors = validateEnquiry(
      {
        name: "Priya Menon",
        phone: "+91 98765 43210",
        checkIn: "2026-12-21",
        checkOut: "2026-12-23",
        adults: 2,
        children: 0,
        roomCount: 1,
        targetPhoneE164: "+919605605747",
      },
      ALLOWED_PHONES,
      TODAY
    );
    expect(hasEnquiryErrors(errors)).toBe(false);
  });

  it("rejects past check-in, invalid checkout, zero adults, short name, bad phone", () => {
    const errors = validateEnquiry(
      {
        name: "A",
        phone: "123",
        checkIn: "2026-12-19",
        checkOut: "2026-12-19",
        adults: 0,
        children: -1,
        roomCount: 0,
        targetPhoneE164: "+910000000000",
      },
      ALLOWED_PHONES,
      TODAY
    );

    expect(errors.name).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.checkIn).toBeDefined();
    expect(errors.checkOut).toBeDefined();
    expect(errors.adults).toBeDefined();
    expect(errors.children).toBeDefined();
    expect(errors.roomCount).toBeDefined();
    expect(errors.targetPhoneE164).toBeDefined();
  });

  it("sanitises untrusted prefill query params safely", () => {
    const validSlugs = new Set(["room-category-1"]);
    const safe = sanitiseEnquiryPrefill(
      {
        room: "<script>alert(1)</script>",
        checkin: "2020-01-01",
        adults: "99",
        children: "2",
        rooms: "3",
      },
      validSlugs,
      TODAY
    );
    expect(safe.roomSlug).toBe("");
    expect(safe.checkIn).toBe("");
    expect(safe.adults).toBe(2);
    expect(safe.children).toBe(2);
    expect(safe.roomCount).toBe(3);

    const valid = sanitiseEnquiryPrefill(
      { room: "room-category-1", checkin: "2026-12-25", checkout: "2026-12-27" },
      validSlugs,
      TODAY
    );
    expect(valid.roomSlug).toBe("room-category-1");
    expect(valid.checkIn).toBe("2026-12-25");
    expect(valid.checkOut).toBe("2026-12-27");
  });
});

describe("placeholder detector", () => {
  it("detects [TBD: ...] tokens in nested objects", () => {
    expect(isPlaceholder("[TBD: tagline]")).toBe(true);
    expect(isPlaceholder("Immanuel Holidays Stay")).toBe(false);
    const hits = findPlaceholderPaths({
      a: "ok",
      b: ["[TBD: nested item]"],
    });
    expect(hits).toEqual([{ path: "b[0]", value: "[TBD: nested item]" }]);
  });
});
