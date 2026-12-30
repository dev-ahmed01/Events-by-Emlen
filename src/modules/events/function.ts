import { prisma, hasDatabase } from "@/lib/db";

export type PublicEvent = {
  id: string; name: string; slug: string; summary: string;
  startAt: Date; location: string | null; format: string; image: string | null; registerUrl: string | null;
};

// Loads published, confirmed, future events. Returns [] when no DB or no events.
export async function getUpcomingEvents(): Promise<PublicEvent[]> {
  if (!hasDatabase()) return [];
  try {
    const rows = await prisma.upcomingEvent.findMany({
      where: { published: true, status: "CONFIRMED", startAt: { gte: new Date() } },
      orderBy: { startAt: "asc" },
      select: { id: true, name: true, slug: true, summary: true, startAt: true, location: true, format: true, image: true, registerUrl: true },
    });
    return rows;
  } catch {
    return [];
  }
}
