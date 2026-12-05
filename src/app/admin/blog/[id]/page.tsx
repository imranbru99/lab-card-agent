import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { DeletePostForm, PostForm } from "@/components/forms";

export const metadata: Metadata = { title: "Edit post", description: "Edit a Lab Card journal post." };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const { id } = await params;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Journal" title={post.title} />
      <PostForm post={post} />
      <div style={{ marginTop: "1rem" }}>
        <DeletePostForm postId={post.id} />
      </div>
    </section>
  );
}
