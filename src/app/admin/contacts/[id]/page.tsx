import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatWhen } from "@/lib/format";
import { FlashQuery } from "@/components/flash";
import { updateContact } from "@/server/content-actions";

export const metadata: Metadata = { title: "Message", description: "One contact message." };

export default async function ContactDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <p className="kicker">{message.topic}</p>
      <h1>{message.name}</h1>
      <p className="lede">{message.email} · {formatWhen(message.createdAt)} UTC · {message.status}</p>
      <article className="card"><p>{message.body}</p></article>
      <form action={updateContact} className="form-card card" style={{ marginTop: "1rem" }}>
        <input type="hidden" name="id" value={message.id} />
        <label>
          Status
          <select name="status" defaultValue={message.status}>
            <option value="open">Open</option>
            <option value="answered">Answered</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        <button className="btn" type="submit">Save status</button>
      </form>
    </section>
  );
}
