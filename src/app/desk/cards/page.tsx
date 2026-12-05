import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { cardScope } from "@/lib/access";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { tickCount } from "@/lib/format";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = { title: "Cards", description: "Stored lab cards." };

export default async function CardsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string; q?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const q = (query.q || "").trim();
  const cards = await prisma.card.findMany({
    where: {
      ...cardScope(user),
      ...(q ? { title: { contains: q } } : {}),
    },
    orderBy: { updatedAt: "desc" },
    include: { steps: { select: { ticked: true } }, owner: { select: { name: true } } },
    take: 200,
  });
  return (
    <section className="wrap section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Cards" title="Stored cards" lede={CAMERA_LINE}>
        <Link className="btn" href="/desk/cards/new">New card</Link>
      </PageIntro>
      <form className="search" action="/desk/cards">
        <input name="q" defaultValue={q} aria-label="Search titles" placeholder="Search titles" />
        <button className="btn btn-secondary" type="submit">Search</button>
      </form>
      <div className="list">
        {cards.map((card) => {
          const tally = tickCount(card.steps);
          return (
            <Link className="card-row" key={card.id} href={`/desk/cards/${card.id}`}>
              <span className="tool-name">{card.toolWord}</span>
              <strong>{card.title}</strong>
              <span className="muted">
                Expected word {card.expectedWord} · {tally.ticked} of {tally.total} ticked · {card.owner.name}
                {card.kitchen ? " · kitchen" : ""}
                {card.closed ? " · closed" : ""}
              </span>
            </Link>
          );
        })}
        {cards.length === 0 ? <p>No card matches that search.</p> : null}
      </div>
    </section>
  );
}
