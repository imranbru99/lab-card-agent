import Link from "next/link";
import { CAMERA_LINE } from "@/lib/constants";

export default function NotFound() {
  return (
    <main id="main" className="narrow section">
      <p className="kicker">Missing page</p>
      <h1>That page is not on the bench.</h1>
      <p className="lede">{CAMERA_LINE}</p>
      <div className="cluster" style={{ marginTop: "1rem" }}>
        <Link className="btn" href="/">Home</Link>
        <Link className="btn btn-secondary" href="/kitchen">Kitchen card</Link>
      </div>
    </main>
  );
}
