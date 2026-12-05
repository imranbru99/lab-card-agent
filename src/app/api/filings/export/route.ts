import { prisma } from "@/lib/prisma";
import { cardScope } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { csvResponse, requireExportUser } from "@/lib/exports";
import { formatWhen } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function GET() {
  const { user, denied } = await requireExportUser();
  if (!user) return denied;
  const filings = await prisma.filing.findMany({
    where: { card: cardScope(user) },
    orderBy: { createdAt: "asc" },
    include: { card: true, observation: true },
  });
  const csv = toCsv(
    ["card", "observation", "line", "matched", "source", "createdAt"],
    filings.map((filing) => [
      filing.card.title,
      filing.observation.body,
      filing.line,
      filing.matched,
      filing.source,
      formatWhen(filing.createdAt),
    ]),
  );
  return csvResponse("lab-filings.csv", csv);
}
