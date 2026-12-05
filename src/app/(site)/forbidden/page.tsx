import type { Metadata } from "next";
import Link from "next/link";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Forbidden",
  description: "That part of Lab Card is closed to this account.",
  robots: { index: false, follow: false },
};

export default function ForbiddenPage() {
  return (
    <article className="narrow section">
      <p className="kicker">Forbidden</p>
      <h1>This account cannot open that page.</h1>
      <p className="lede">Learners stay on the desk. Staff cannot edit roles or delete users. {CAMERA_LINE}</p>
      <div className="btn-row">
        <Link className="btn" href="/desk">Back to the desk</Link>
        <Link className="btn btn-secondary" href="/">Home</Link>
      </div>
    </article>
  );
}
