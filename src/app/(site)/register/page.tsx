import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { CAMERA_LINE } from "@/lib/constants";
import { register } from "@/server/auth-actions";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a learner account on Lab Card. New accounts cannot grant themselves staff or administrator.",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  return (
    <article className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Register" title="A learner account" lede={`${CAMERA_LINE} Registration always creates a learner.`} />
      <form action={register} className="form-card card">
        <label>
          Name
          <input name="name" required minLength={2} maxLength={80} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
        </label>
        <button className="btn" type="submit">Create account</button>
      </form>
      <p className="lede">Already have a desk? <Link href="/login">Sign in</Link></p>
    </article>
  );
}
