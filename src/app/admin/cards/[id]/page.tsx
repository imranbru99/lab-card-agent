import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadCard } from "@/lib/cards";
import { formatWhen } from "@/lib/format";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = { title: "Card record", description: "A stored Lab Card and its filings." };

export default async function AdminCardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const card = await loadCard(id);
  if (!card) notFound();
  return (
    <section className="narrow section">
      <p className="kicker">Card record</p>
      <h1>{card.title}</h1>
      <p className="lede">
        Tool word {card.toolWord}. Expected word {card.expectedWord}. Owner {card.owner.email}. {CAMERA_LINE}
      </p>
      <p><Link className="btn" href={`/desk/cards/${card.id}`}>Open on the desk</Link></p>
      <ol className="steps">
        {card.steps.map((step) => (
          <li className="step" key={step.id}>
            <span className="step-no">{step.position}</span>
            <span>{step.title}</span>
            <span>{step.ticked ? "Ticked" : "Open"}</span>
          </li>
        ))}
      </ol>
      <div className="stack" style={{ marginTop: "1rem" }}>
        {card.notes.map((note) => (
          <article className="sentence" key={note.id}>
            <p>{note.body}</p>
            <p className="muted">{formatWhen(note.createdAt)} UTC</p>
            <strong>{note.filings[0]?.line ?? "Waiting for LAB_WORD."}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
