import type { Metadata } from "next";
import { requireStaff } from "@/lib/session";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { UserForm } from "@/components/forms";

export const metadata: Metadata = { title: "New user", description: "Create a Lab Card account." };

export default async function NewUserPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="People" title="New user" lede="Passwords are stored as hashes. A new learner can also register themselves." />
      <UserForm actorRole={actor.role} />
    </section>
  );
}
