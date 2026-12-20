export function normaliseWhatsAppNumber(e164: string): string {
  // wa.me requires digits only, including country code, with no +, spaces or dashes
  return e164.replace(/\D/g, "");
}

export function buildWhatsAppUrl(e164: string, text: string): string {
  const phone = normaliseWhatsAppNumber(e164);
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function buildTelHref(e164: string): string {
  const cleaned = e164.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}
