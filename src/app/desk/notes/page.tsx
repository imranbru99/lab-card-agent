import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { cardScope } from "@/lib/access";
import { PageIntro } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = { title: "Notes", description: "Observations stored on Lab Card." };

export default async function NotesPage() {
  const user = await requireUser();
  const notes = await prisma.observation.findMany({
    where: { card: cardScope(user) },
    orderBy: { createdAt: "desc" },
    take: 200,
    include: {
      card: true,
      author: { select: { name: true } },
      filings: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });
  return (
    <section className="wrap section">
      <PageIntro kicker="Notes" title="Observations" lede={CAMERA_LINE} />
      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>Card</th>
              <th>Observation</th>
              <th>Filed line</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note) => (
              <tr key={note.id}>
                <td><Link href={`/desk/cards/${note.cardId}`}>{note.card.title}</Link></td>
                <td>{note.body}<div className="muted">{note.author.name}</div></td>
                <td>{note.filings[0]?.line ?? "Waiting for LAB_WORD."}</td>
                <td>{formatWhen(note.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {notes.length === 0 ? <p>No observations yet.</p> : null}
      </div>
    </section>
  );
}
