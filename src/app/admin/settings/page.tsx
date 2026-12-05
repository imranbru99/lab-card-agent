import type { Metadata } from "next";
import { requireStaff } from "@/lib/session";
import { brand } from "@/lib/settings";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { saveSettings } from "@/server/system-actions";

export const metadata: Metadata = { title: "Settings", description: "Desk name, support email, and the wordEnabled flag." };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const [actor, desk] = await Promise.all([requireStaff(), brand()]);
  return (
    <section className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro
        kicker="Settings"
        title="wordEnabled"
        lede="When the flag is on, LAB_WORD may file a line. When it is off, the job skips and leaves existing filings in place."
      />
      {actor.role === "ADMIN" ? (
        <form action={saveSettings} className="form-card card">
          <label>
            Desk name
            <input name="companyName" defaultValue={desk.companyName} required minLength={2} maxLength={60} />
          </label>
          <label>
            Support email
            <input name="supportEmail" type="email" defaultValue={desk.supportEmail} required />
          </label>
          <label className="check">
            <input type="checkbox" name="wordEnabled" defaultChecked={desk.wordEnabled} />
            wordEnabled — LAB_WORD may file a line
          </label>
          <button className="btn" type="submit">Save settings</button>
        </form>
      ) : (
        <article className="card">
          <p>Desk name: {desk.companyName}</p>
          <p>Support email: {desk.supportEmail}</p>
          <p>wordEnabled is {desk.wordEnabled ? "on" : "off"}.</p>
          <p>Only an administrator can change wordEnabled.</p>
        </article>
      )}
    </section>
  );
}
