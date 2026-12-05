import { prisma } from "@/lib/prisma";
import { cardScope } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { csvResponse, requireExportUser } from "@/lib/exports";
import { formatWhen } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function GET() {
  const { user, denied } = await requireExportUser();
  if (!user) return denied;
  const notes = await prisma.observation.findMany({
    where: { card: cardScope(user) },
    orderBy: { createdAt: "asc" },
    include: { card: true, author: true },
  });
  const csv = toCsv(
    ["card", "toolWord", "expectedWord", "observation", "author", "createdAt"],
    notes.map((note) => [
      note.card.title,
      note.card.toolWord,
      note.card.expectedWord,
      note.body,
      note.author.email,
      formatWhen(note.createdAt),
    ]),
  );
  return csvResponse("lab-notes.csv", csv);
}
