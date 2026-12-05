import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/session";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { DeleteUserForm, UserForm } from "@/components/forms";

export const metadata: Metadata = { title: "Edit user", description: "Update a Lab Card account." };

export default async function EditUserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  const { id } = await params;
  const user = await prisma.user.findUnique({
    where: { id },
    include: { _count: { select: { cards: true, notes: true } } },
  });
  if (!user) notFound();
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="People" title={user.name} lede={`${user._count.cards} cards · ${user._count.notes} observations`} />
      <UserForm actorRole={actor.role} user={user} />
      {actor.role === "ADMIN" && actor.id !== user.id ? (
        <div style={{ marginTop: "1rem" }}>
          <DeleteUserForm userId={user.id} />
        </div>
      ) : null}
      {actor.role !== "ADMIN" ? <p className="lede">Staff cannot delete users.</p> : null}
      {actor.role === "ADMIN" && actor.id === user.id ? <p className="lede">You cannot delete your own account.</p> : null}
    </section>
  );
}
