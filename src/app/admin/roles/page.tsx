import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { ROLE_BLURB, ROLE_LABEL, ROLES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Roles",
  description: "Administrator, staff, and learner on Lab Card. Staff cannot edit roles or delete users.",
};

export default function RolesPage() {
  return (
    <section className="wrap section">
      <PageIntro
        kicker="Roles"
        title="Three roles, fixed in the server"
        lede="There is no separate role editor. An administrator changes a person's role on that person's page. Staff who post a role change or a delete are refused."
      />
      <div className="grid-3">
        {ROLES.map((role) => (
          <article className="card" key={role}>
            <p className="kicker">{role}</p>
            <h2>{ROLE_LABEL[role]}</h2>
            <p>{ROLE_BLURB[role]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
