import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";
import { requireUser } from "@/lib/session";
import { canManage } from "@/lib/access";

export const metadata: Metadata = { title: "CSV", description: "Download Lab Card rows as CSV." };

export default async function ExportPage() {
  const user = await requireUser();
  const scope = canManage(user.role) ? "every row on the desk" : "your cards, notes, and filings";
  return (
    <section className="narrow section">
      <PageIntro kicker="CSV" title="Download the desk" lede={`${CAMERA_LINE} This download includes ${scope}.`} />
      <div className="stack">
        <article className="card">
          <h2>Cards</h2>
          <p>Title, tool word, expected word, steps, ticked steps, owner, kitchen, closed.</p>
          <p><a className="btn" href="/api/cards/export">Download cards</a></p>
        </article>
        <article className="card">
          <h2>Notes</h2>
          <p>Card, tool word, expected word, observation, author, and time.</p>
          <p><a className="btn" href="/api/notes/export">Download notes</a></p>
        </article>
        <article className="card">
          <h2>Filings</h2>
          <p>Card, observation, filed sentence, whether the word matched, and time.</p>
          <p><a className="btn" href="/api/filings/export">Download filings</a></p>
        </article>
      </div>
    </section>
  );
}
