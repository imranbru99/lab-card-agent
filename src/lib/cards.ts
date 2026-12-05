import { prisma } from "./prisma";

export function cardDetailInclude() {
  return {
    owner: { select: { id: true, name: true, email: true } },
    steps: { orderBy: { position: "asc" as const } },
    notes: {
      orderBy: { createdAt: "desc" as const },
      include: {
        author: { select: { name: true } },
        filings: { orderBy: { createdAt: "desc" as const }, take: 1 },
      },
    },
  };
}

export async function loadCard(id: string) {
  return prisma.card.findUnique({ where: { id }, include: cardDetailInclude() });
}

export async function pendingObservationIds() {
  const jobs = await prisma.job.findMany({
    where: { type: "LAB_WORD", status: { in: ["pending", "running"] } },
    select: { payload: true },
  });
  const ids: string[] = [];
  for (const job of jobs) {
    try {
      const payload = JSON.parse(job.payload) as { observationId?: string };
      if (payload.observationId) ids.push(payload.observationId);
    } catch {
      continue;
    }
  }
  return ids;
}
