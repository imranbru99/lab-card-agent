import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { canEditCard } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { CardForm, DeleteCardForm } from "@/components/forms";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = { title: "Edit card", description: "Edit a stored lab card." };

export default async function EditCardPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const card = await prisma.card.findUnique({
    where: { id },
    include: { steps: { orderBy: { position: "asc" } } },
  });
  if (!card) notFound();
  if (!canEditCard(user, card.ownerId)) redirect("/forbidden");
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro
        kicker="Edit"
        title={card.title}
        lede={`${CAMERA_LINE} Earlier filings keep the sentence from the job that wrote them.`}
      />
      <CardForm card={card} />
      {card.kitchen ? null : (
        <div style={{ marginTop: "1rem" }}>
          <DeleteCardForm cardId={card.id} />
        </div>
      )}
    </section>
  );
}
