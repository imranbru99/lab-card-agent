import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { cardScope } from "@/lib/access";
import { PageIntro } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = { title: "Filings", description: "Sentences filed by LAB_WORD." };

export default async function FilingsPage() {
  const user = await requireUser();
  const filings = await prisma.filing.findMany({
    where: { card: cardScope(user) },
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { card: true, observation: true },
  });
  return (
    <section className="wrap section">
      <PageIntro kicker="Filings" title="Filed sentences" lede={`${CAMERA_LINE} Each line comes from a LAB_WORD job.`} />
      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>Card</th>
              <th>Observation</th>
              <th>Line</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {filings.map((filing) => (
              <tr key={filing.id}>
                <td><Link href={`/desk/cards/${filing.cardId}`}>{filing.card.title}</Link></td>
                <td>{filing.observation.body}</td>
                <td className={filing.matched ? "filed-line in" : "filed-line"}>{filing.line}</td>
                <td>{formatWhen(filing.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filings.length === 0 ? <p>No filing yet.</p> : null}
      </div>
    </section>
  );
}
