import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { PostForm } from "@/components/forms";

export const metadata: Metadata = { title: "New post", description: "Write a Lab Card journal post." };

export default async function NewPostPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Journal" title="New post" lede="Separate paragraphs with a blank line. The body is stored as text." />
      <PostForm />
    </section>
  );
}
