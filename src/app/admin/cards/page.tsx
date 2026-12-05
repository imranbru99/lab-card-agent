import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { tickCount } from "@/lib/format";

export const metadata: Metadata = { title: "All cards", description: "Every card stored on Lab Card." };

export default async function AdminCardsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const query = await searchParams;
  const q = (query.q || "").trim();
  const cards = await prisma.card.findMany({
    where: q ? { title: { contains: q } } : {},
    orderBy: { updatedAt: "desc" },
    include: { owner: true, steps: { select: { ticked: true } }, _count: { select: { notes: true, filings: true } } },
    take: 200,
  });
  return (
    <section className="wrap section">
      <PageIntro kicker="Cards" title="Every card" lede="Open a card to read its steps, notes, and filed sentences." />
      <form className="search" action="/admin/cards">
        <input name="q" defaultValue={q} aria-label="Search titles" placeholder="Search titles" />
        <button className="btn btn-secondary" type="submit">Search</button>
      </form>
      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Tool</th>
              <th>Word</th>
              <th>Steps</th>
              <th>Notes</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {cards.map((card) => {
              const tally = tickCount(card.steps);
              return (
                <tr key={card.id}>
                  <td><Link href={`/admin/cards/${card.id}`}>{card.title}</Link></td>
                  <td>{card.toolWord}</td>
                  <td>{card.expectedWord}</td>
                  <td>{tally.ticked}/{tally.total}</td>
                  <td>{card._count.notes}</td>
                  <td>{card.owner.email}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
