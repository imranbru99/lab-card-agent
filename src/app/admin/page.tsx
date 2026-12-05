import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { wordEnabled } from "@/lib/settings";
import { PageIntro } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = { title: "Admin", description: "Lab Card office overview." };

export default async function AdminHome() {
  const [enabled, users, cards, notes, filings, pending, messages] = await Promise.all([
    wordEnabled(),
    prisma.user.groupBy({ by: ["role"], _count: { _all: true } }),
    prisma.card.count(),
    prisma.observation.count(),
    prisma.filing.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.contactMessage.count({ where: { status: "open" } }),
  ]);
  const roleCount = Object.fromEntries(users.map((row) => [row.role, row._count._all]));
  return (
    <section className="wrap section">
      <PageIntro
        kicker="Office"
        title="The bench from here"
        lede={`${CAMERA_LINE} wordEnabled is ${enabled ? "on" : "off"}.`}
      />
      <div className="stat-row">
        <article className="card stat"><span className="muted">Administrators</span><strong>{roleCount.ADMIN ?? 0}</strong></article>
        <article className="card stat"><span className="muted">Staff</span><strong>{roleCount.STAFF ?? 0}</strong></article>
        <article className="card stat"><span className="muted">Learners</span><strong>{roleCount.USER ?? 0}</strong></article>
        <article className="card stat"><span className="muted">Open messages</span><strong>{messages}</strong></article>
      </div>
      <div className="stat-row" style={{ marginTop: "0.7rem" }}>
        <article className="card stat"><span className="muted">Cards</span><strong>{cards}</strong></article>
        <article className="card stat"><span className="muted">Notes</span><strong>{notes}</strong></article>
        <article className="card stat"><span className="muted">Filings</span><strong>{filings}</strong></article>
        <article className="card stat"><span className="muted">Pending jobs</span><strong>{pending}</strong></article>
      </div>
      <div className="btn-row">
        <Link className="btn" href="/admin/jobs">Run jobs</Link>
        <Link className="btn btn-secondary" href="/admin/settings">wordEnabled</Link>
      </div>
    </section>
  );
}
