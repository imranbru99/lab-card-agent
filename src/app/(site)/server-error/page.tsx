import type { Metadata } from "next";
import Link from "next/link";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Server error",
  description: "What to do when a Lab Card page fails while it is loading.",
  robots: { index: false, follow: false },
};

export default function ServerErrorPage() {
  return (
    <article className="narrow section">
      <p className="kicker">Server error</p>
      <h1>When a page cannot finish</h1>
      <p className="lede">
        This page explains the failure. It does not raise one. If a view breaks, the error screen offers a retry and a link here. Your cards stay stored. {CAMERA_LINE}
      </p>
      <div className="btn-row">
        <Link className="btn" href="/">Home</Link>
        <Link className="btn btn-secondary" href="/contact">Contact</Link>
      </div>
    </article>
  );
}
