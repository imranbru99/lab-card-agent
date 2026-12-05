import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = { title: "Export", description: "CSV downloads for the whole Lab Card desk." };

export default function AdminExportPage() {
  return (
    <section className="narrow section">
      <PageIntro kicker="CSV" title="Office downloads" lede={`${CAMERA_LINE} These files include every row.`} />
      <div className="cluster">
        <a className="btn" href="/api/cards/export">Cards</a>
        <a className="btn" href="/api/notes/export">Notes</a>
        <a className="btn" href="/api/filings/export">Filings</a>
      </div>
    </section>
  );
}
