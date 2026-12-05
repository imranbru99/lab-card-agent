import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { CAMERA_LINE, KITCHEN_DETAIL } from "@/lib/constants";
import { formatWhen } from "@/lib/format";

export const metadata: Metadata = {
  title: "Kitchen card",
  description: "The kitchen card is vinegar and baking soda in a glass. The expected word is foam. Lab Card stores the card and does not open a camera.",
};

export default async function KitchenPage() {
  const card = await prisma.card.findFirst({
    where: { kitchen: true },
    include: {
      steps: { orderBy: { position: "asc" } },
      notes: {
        orderBy: { createdAt: "asc" },
        include: { filings: { orderBy: { createdAt: "desc" }, take: 1 } },
      },
    },
  });

  return (
    <article className="narrow section">
      <PageIntro
        kicker="Kitchen card"
        title="Vinegar and baking soda"
        lede={`${KITCHEN_DETAIL} ${CAMERA_LINE}`}
      />
      {card ? (
        <div className="stack">
          <p>Tool word <strong>{card.toolWord}</strong>. Expected word <strong>{card.expectedWord}</strong>.</p>
          <ol className="steps">
            {card.steps.map((step) => (
              <li className="step" key={step.id}>
                <span className="step-no">{step.position}</span>
                <span>{step.title}</span>
                <span>{step.ticked ? "Ticked" : "Open"}</span>
              </li>
            ))}
          </ol>
          {card.notes.map((note) => (
            <article className="sentence" key={note.id}>
              <p>{note.body}</p>
              <p className="muted">{formatWhen(note.createdAt)} UTC</p>
              <strong>{note.filings[0]?.line ?? "Waiting for LAB_WORD."}</strong>
            </article>
          ))}
        </div>
      ) : (
        <p>The kitchen card is stored when the desk is seeded.</p>
      )}
    </article>
  );
}
