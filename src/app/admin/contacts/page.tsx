import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { formatWhen } from "@/lib/format";

export const metadata: Metadata = { title: "Messages", description: "Contact messages stored on Lab Card." };

export default async function ContactsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <section className="wrap section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Messages" title="Contact" lede="Messages are stored here. The desk does not send email." />
      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>From</th>
              <th>Topic</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message.id}>
                <td>{formatWhen(message.createdAt)}</td>
                <td><Link href={`/admin/contacts/${message.id}`}>{message.name}</Link><div className="muted">{message.email}</div></td>
                <td>{message.topic}</td>
                <td>{message.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
