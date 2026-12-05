import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { IN_NOTE } from "@/lib/constants";

export const metadata: Metadata = { title: "All filings", description: "Every LAB_WORD sentence on Lab Card." };

export default async function AdminFilingsPage() {
  const filings = await prisma.filing.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { card: true, observation: true },
  });
  return (
    <section className="wrap section">
      <PageIntro kicker="Filings" title="Every filed sentence" lede={`A match uses this sentence: ${IN_NOTE}`} />
      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Card</th>
              <th>Observation</th>
              <th>Line</th>
            </tr>
          </thead>
          <tbody>
            {filings.map((filing) => (
              <tr key={filing.id}>
                <td>{formatWhen(filing.createdAt)}</td>
                <td><Link href={`/admin/cards/${filing.cardId}`}>{filing.card.title}</Link></td>
                <td>{filing.observation.body}</td>
                <td>{filing.line}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
