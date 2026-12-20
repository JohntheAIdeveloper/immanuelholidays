import { describe, expect, it } from "vitest";
import {
  buildTelHref,
  buildWhatsAppUrl,
  normaliseWhatsAppNumber,
} from "@/lib/whatsapp";

describe("whatsapp helpers", () => {
  it("normalises E.164 and formatted numbers to digits only", () => {
    expect(normaliseWhatsAppNumber("+91 96056 05747")).toBe("919605605747");
    expect(normaliseWhatsAppNumber("+917607782551")).toBe("917607782551");
  });

  it("encodes multi-line messages with special and non-Latin characters losslessly", () => {
    const text = "Hello & welcome!\nRoom #2 · Vagamon\nName: അരുൺ 😊";
    const url = buildWhatsAppUrl("+919605605747", text);
    expect(url.startsWith("https://wa.me/919605605747?text=")).toBe(true);
    const decoded = decodeURIComponent(url.split("?text=")[1] ?? "");
    expect(decoded).toBe(text);
  });

  it("builds valid tel: links", () => {
    expect(buildTelHref("+91 96056 05747")).toBe("tel:+919605605747");
  });
});
