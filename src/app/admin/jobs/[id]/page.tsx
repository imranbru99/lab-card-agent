import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatWhen } from "@/lib/format";

export const metadata: Metadata = { title: "Job", description: "One Lab Card job." };

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id } });
  if (!job) notFound();
  return (
    <section className="narrow section">
      <p className="kicker">{job.type}</p>
      <h1>{job.status}</h1>
      <p className="lede">Queued {formatWhen(job.createdAt)} UTC. Attempts {job.attempts} of {job.maxAttempts}.</p>
      <h2>Payload</h2>
      <pre className="payload">{job.payload}</pre>
      <h2>Result</h2>
      <pre className="payload">{job.result || "No result yet."}</pre>
      {job.lastError ? <p className="flash bad">{job.lastError}</p> : null}
      <p style={{ marginTop: "1rem" }}><Link href="/admin/jobs">All jobs</Link></p>
    </section>
  );
}
