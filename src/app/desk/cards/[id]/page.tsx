import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { canEditCard, canWorkCard } from "@/lib/access";
import { loadCard, pendingObservationIds } from "@/lib/cards";
import { CardBoard } from "@/components/card-board";
import { FlashQuery } from "@/components/flash";

export const metadata: Metadata = { title: "Card", description: "Tick steps and write an observation." };

export default async function CardPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const card = await loadCard(id);
  if (!card) notFound();
  if (!canWorkCard(user, card.ownerId)) redirect("/forbidden");
  const pendingIds = await pendingObservationIds();
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <CardBoard
        card={card}
        canEdit={canEditCard(user, card.ownerId)}
        canWork
        pendingIds={pendingIds}
      />
    </section>
  );
}
