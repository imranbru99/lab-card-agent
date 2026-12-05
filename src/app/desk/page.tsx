import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { cardScope } from "@/lib/access";
import { wordEnabled } from "@/lib/settings";
import { PageIntro } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = { title: "Today", description: "The Lab Card desk for today." };

export default async function DeskHome() {
  const user = await requireUser();
  const scope = cardScope(user);
  const [enabled, cards, notes, filings, unread, latest] = await Promise.all([
    wordEnabled(),
    prisma.card.count({ where: scope }),
    prisma.observation.count({ where: { card: scope } }),
    prisma.filing.count({ where: { card: scope } }),
    prisma.notice.count({ where: { userId: user.id, read: false } }),
    prisma.filing.findMany({
      where: { card: scope },
      orderBy: { createdAt: "desc" },
      take: 4,
      include: { observation: true, card: true },
    }),
  ]);
  return (
    <section className="wrap section">
      <PageIntro
        kicker="Today"
        title={`Hello, ${user.name}`}
        lede={`${CAMERA_LINE} wordEnabled is ${enabled ? "on" : "off"}.`}
      />
      <div className="stat-row">
        <article className="card stat"><span className="muted">Cards</span><strong>{cards}</strong></article>
        <article className="card stat"><span className="muted">Notes</span><strong>{notes}</strong></article>
        <article className="card stat"><span className="muted">Filings</span><strong>{filings}</strong></article>
        <article className="card stat"><span className="muted">Unread notices</span><strong>{unread}</strong></article>
      </div>
      <div className="stack" style={{ marginTop: "1rem" }}>
        {latest.map((filing) => (
          <article className="sentence" key={filing.id}>
            <p className="muted">{filing.card.title}</p>
            <p>{filing.observation.body}</p>
            <strong>{filing.line}</strong>
          </article>
        ))}
        {latest.length === 0 ? <p>No filing yet. Open a card and save an observation.</p> : null}
        <div className="cluster">
          <Link className="btn" href="/desk/cards">Cards</Link>
          <Link className="btn btn-secondary" href="/kitchen">Kitchen card</Link>
        </div>
      </div>
    </section>
  );
}
