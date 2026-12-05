import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { formatWhen } from "@/lib/format";

export const metadata: Metadata = { title: "Audit", description: "Recent actions on the Lab Card desk." };

export default async function AuditPage() {
  const rows = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 150,
    include: { user: { select: { email: true } } },
  });
  return (
    <section className="wrap section">
      <PageIntro kicker="Audit" title="Recent actions" lede="Sign-ins, card changes, settings, and job runs are recorded here." />
      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Who</th>
              <th>Action</th>
              <th>Entity</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{formatWhen(row.createdAt)}</td>
                <td>{row.user?.email ?? "System"}</td>
                <td>{row.action}</td>
                <td>{row.entityType} {row.entityId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
