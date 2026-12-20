import type { MetadataRoute } from "next";
import { env } from "@/config/env";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = env.siteUrl;

  const staticRoutes = [
    "",
    "/about",
    "/gallery",
    "/experiences",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/contact" || route === "/gallery" ? 0.9 : 0.7,
  }));
}
