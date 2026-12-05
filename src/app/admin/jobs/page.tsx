import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { formatWhen } from "@/lib/format";
import { queueMissingLabWords, runQueuedJobs } from "@/server/system-actions";

export const metadata: Metadata = { title: "Jobs", description: "Run LAB_WORD jobs on Lab Card." };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  return (
    <section className="wrap section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro
        kicker="Queue"
        title="Jobs"
        lede="Run pending jobs does the same work as npm run jobs. Queue missing LAB_WORD jobs only for observations that have no filing yet."
      />
      <div className="cluster" style={{ marginBottom: "1rem" }}>
        <form action={runQueuedJobs}>
          <button className="btn" type="submit">Run pending jobs</button>
        </form>
        <form action={queueMissingLabWords}>
          <button className="btn btn-secondary" type="submit">Queue missing LAB_WORD jobs</button>
        </form>
      </div>
      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>Attempts</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td><Link href={`/admin/jobs/${job.id}`}>{formatWhen(job.createdAt)}</Link></td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.attempts}/{job.maxAttempts}</td>
                <td>{job.result || job.lastError}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {jobs.length === 0 ? <p>No jobs yet.</p> : null}
      </div>
    </section>
  );
}
