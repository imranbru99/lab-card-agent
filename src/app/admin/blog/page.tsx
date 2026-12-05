import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { formatWhen } from "@/lib/format";

export const metadata: Metadata = { title: "Journal admin", description: "Edit the Lab Card journal." };

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <section className="wrap section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Journal" title="Posts" lede="Published posts appear on the public journal. Drafts stay here.">
        <Link className="btn" href="/admin/blog/new">New post</Link>
      </PageIntro>
      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Slug</th>
              <th>State</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td><Link href={`/admin/blog/${post.id}`}>{post.title}</Link></td>
                <td>{post.slug}</td>
                <td>{post.published ? "Published" : "Draft"}</td>
                <td>{formatWhen(post.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
