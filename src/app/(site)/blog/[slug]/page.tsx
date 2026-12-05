import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Prose } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { CAMERA_LINE } from "@/lib/constants";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug }, include: { author: true } });
  if (!post || !post.published) notFound();
  return (
    <article className="narrow section">
      <p className="kicker">Journal</p>
      <h1>{post.title}</h1>
      <p className="lede">{post.excerpt}</p>
      <p className="muted">
        {post.author?.name ?? "Lab Card"} · {post.publishedAt ? formatWhen(post.publishedAt) : ""} UTC
      </p>
      <div style={{ marginTop: "1rem" }}>
        <Prose text={post.body} />
      </div>
      <p className="lede">{CAMERA_LINE}</p>
      <p style={{ marginTop: "1rem" }}><Link href="/blog">All notes</Link></p>
    </article>
  );
}
