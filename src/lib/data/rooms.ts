import { rooms } from "@/data/rooms";
import type { Room } from "@/types/domain";

/**
 * Data-access seam for rooms.
 * Keeping these functions async lets a future database or CMS replace src/data/rooms.ts
 * without modifying pages or components.
 */
export async function getRooms(): Promise<Room[]> {
  return [...rooms].sort((a, b) => a.order - b.order);
}

export async function getFeaturedRooms(limit = 3): Promise<Room[]> {
  const all = await getRooms();
  const featured = all.filter((r) => r.featured);
  const source = featured.length > 0 ? featured : all;
  return source.slice(0, limit);
}

export async function getRoomBySlug(slug: string): Promise<Room | undefined> {
  const all = await getRooms();
  return all.find((r) => r.slug === slug);
}

export async function getOtherRooms(
  excludeSlug: string,
  limit = 2
): Promise<Room[]> {
  const all = await getRooms();
  return all.filter((r) => r.slug !== excludeSlug).slice(0, limit);
}
