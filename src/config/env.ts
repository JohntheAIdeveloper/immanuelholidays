function normaliseUrl(raw: string | undefined): string {
  if (!raw || raw.trim() === "") return "http://localhost:3000";
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const env = {
  siteUrl: normaliseUrl(
    process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_URL
  ),
  deployEnv: process.env.NEXT_PUBLIC_ENV ?? "development",
  isProduction: process.env.NEXT_PUBLIC_ENV === "production",
  isContentStrict: process.env.CONTENT_STRICT === "1",
  bookingMode: process.env.NEXT_PUBLIC_BOOKING_MODE ?? "whatsapp",
} as const;
