import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { formatWhen } from "@/lib/format";
import { markNoticeRead } from "@/server/content-actions";

export const metadata: Metadata = { title: "Notices", description: "Notices from LAB_WORD." };

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const notices = await prisma.notice.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Notices" title="From the job" lede="LAB_WORD writes a notice when it files a line or skips because wordEnabled is off." />
      <div className="stack">
        {notices.map((notice) => (
          <article className="card" key={notice.id}>
            <p className="kicker">{notice.read ? "Read" : "New"}</p>
            <h2>{notice.title}</h2>
            <p>{notice.body}</p>
            <p className="muted">{formatWhen(notice.createdAt)} UTC</p>
            {notice.read ? null : (
              <form action={markNoticeRead}>
                <input type="hidden" name="id" value={notice.id} />
                <button className="btn btn-secondary btn-small" type="submit">Mark read</button>
              </form>
            )}
          </article>
        ))}
        {notices.length === 0 ? <p>No notices yet.</p> : null}
      </div>
    </section>
  );
}
