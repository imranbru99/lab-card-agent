import type { Metadata } from "next";
import { requireUser } from "@/lib/session";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { ROLE_LABEL } from "@/lib/constants";
import { updatePassword, updateProfile } from "@/server/content-actions";

export const metadata: Metadata = { title: "Account", description: "Update your Lab Card name and password." };

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Account" title={user.name} lede={`${user.email} · ${ROLE_LABEL[user.role]}`} />
      <form action={updateProfile} className="form-card card">
        <label>
          Name
          <input name="name" defaultValue={user.name} required minLength={2} maxLength={80} />
        </label>
        <label>
          Title
          <input name="title" defaultValue={user.title} maxLength={80} />
        </label>
        <button className="btn" type="submit">Save profile</button>
      </form>
      <form action={updatePassword} className="form-card card" style={{ marginTop: "1rem" }}>
        <h2>Password</h2>
        <label>
          Current password
          <input name="current" type="password" autoComplete="current-password" required />
        </label>
        <label>
          New password
          <input name="next" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
        </label>
        <button className="btn" type="submit">Update password</button>
      </form>
    </section>
  );
}
