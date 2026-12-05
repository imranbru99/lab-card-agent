import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { formatWhen } from "@/lib/format";

export const metadata: Metadata = { title: "All notes", description: "Every observation on Lab Card." };

export default async function AdminNotesPage() {
  const notes = await prisma.observation.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { card: true, author: true, filings: { orderBy: { createdAt: "desc" }, take: 1 } },
  });
  return (
    <section className="wrap section">
      <PageIntro kicker="Notes" title="Every observation" />
      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Card</th>
              <th>Author</th>
              <th>Observation</th>
              <th>Line</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note) => (
              <tr key={note.id}>
                <td>{formatWhen(note.createdAt)}</td>
                <td><Link href={`/admin/cards/${note.cardId}`}>{note.card.title}</Link></td>
                <td>{note.author.email}</td>
                <td>{note.body}</td>
                <td>{note.filings[0]?.line ?? "Waiting for LAB_WORD."}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
