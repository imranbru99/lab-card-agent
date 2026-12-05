import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { CardForm } from "@/components/forms";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = { title: "New card", description: "Store a lab card." };

export default async function NewCardPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro
        kicker="New card"
        title="Store a card"
        lede={`${CAMERA_LINE} The tool word and the expected word are each one word of letters.`}
      />
      <CardForm />
    </section>
  );
}
