import { prisma } from "@/lib/prisma";
import { cardScope } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { csvResponse, requireExportUser } from "@/lib/exports";

export const dynamic = "force-dynamic";

export async function GET() {
  const { user, denied } = await requireExportUser();
  if (!user) return denied;
  const cards = await prisma.card.findMany({
    where: cardScope(user),
    orderBy: { title: "asc" },
    include: { owner: true, steps: { select: { ticked: true } } },
  });
  const csv = toCsv(
    ["title", "toolWord", "expectedWord", "steps", "ticked", "owner", "kitchen", "closed"],
    cards.map((card) => [
      card.title,
      card.toolWord,
      card.expectedWord,
      card.steps.length,
      card.steps.filter((step) => step.ticked).length,
      card.owner.email,
      card.kitchen,
      card.closed,
    ]),
  );
  return csvResponse("lab-cards.csv", csv);
}
