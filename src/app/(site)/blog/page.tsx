import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes from the Lab Card desk about the kitchen card, the whole word foam, and the camera boundary.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <article className="narrow section">
      <PageIntro kicker="Journal" title="Notes from the bench" lede={CAMERA_LINE} />
      <div className="stack">
        {posts.map((post) => (
          <article className="card" key={post.id}>
            <p className="muted">{post.publishedAt ? formatWhen(post.publishedAt) : "Draft"} UTC</p>
            <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
