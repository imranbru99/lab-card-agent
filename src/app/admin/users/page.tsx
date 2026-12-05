import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/session";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { ROLE_LABEL } from "@/lib/constants";

export const metadata: Metadata = { title: "Users", description: "Accounts on the Lab Card desk." };

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "asc" },
    include: { _count: { select: { cards: true, notes: true } } },
  });
  return (
    <section className="wrap section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="People" title="Users" lede="Staff cannot edit roles or delete users. Those actions are refused on the server.">
        <Link className="btn" href="/admin/users/new">New user</Link>
      </PageIntro>
      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Cards</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td><Link href={`/admin/users/${user.id}`}>{user.name}</Link></td>
                <td>{user.email}</td>
                <td>{ROLE_LABEL[user.role]}</td>
                <td>{user._count.cards}</td>
                <td>{user._count.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {actor.role === "STAFF" ? <p className="lede">You are signed in as staff. Role changes and deletes stay with an administrator.</p> : null}
    </section>
  );
}
