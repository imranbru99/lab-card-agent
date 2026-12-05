import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { CAMERA_LINE } from "@/lib/constants";
import { login } from "@/server/auth-actions";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Lab Card desk.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string; next?: string }>;
}) {
  const query = await searchParams;
  const next = query.next && query.next.startsWith("/") && !query.next.startsWith("//") ? query.next : "/desk";
  return (
    <article className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Sign in" title="Open the desk" lede={CAMERA_LINE} />
      <form action={login} className="form-card card">
        <input type="hidden" name="next" value={next} />
        <label>
          Email
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        <button className="btn" type="submit">Sign in</button>
      </form>
      <div className="card" style={{ marginTop: "1rem" }}>
        <h2>Desk accounts</h2>
        <p>admin@labcard.test / Admin12345!</p>
        <p>staff@labcard.test / Staff12345!</p>
        <p>user@labcard.test / User12345!</p>
      </div>
      <p className="lede">Need a learner account? <Link href="/register">Register</Link></p>
    </article>
  );
}
