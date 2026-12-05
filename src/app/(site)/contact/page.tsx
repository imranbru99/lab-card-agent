import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { CAMERA_LINE, CONTACT_TOPICS } from "@/lib/constants";
import { brand } from "@/lib/settings";
import { sendContact } from "@/server/content-actions";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Lab Card. Messages are stored on the desk. The desk does not send email.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const desk = await brand();
  return (
    <article className="narrow section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Contact" title="Write to the desk" lede={`${CAMERA_LINE} Messages are stored. Nothing is emailed.`} />
      <div className="card" style={{ marginBottom: "1rem" }}>
        <p><strong>Imran Ahmed</strong></p>
        <p>Email: {desk.supportEmail}</p>
        <p>GitHub: https://github.com/imranbru99</p>
      </div>
      <form action={sendContact} className="form-card card">
        <label>
          Name
          <input name="name" required minLength={2} maxLength={80} />
        </label>
        <label>
          Email
          <input name="email" type="email" required />
        </label>
        <label>
          Topic
          <select name="topic" defaultValue={CONTACT_TOPICS[0]}>
            {CONTACT_TOPICS.map((topic) => (
              <option key={topic} value={topic}>{topic}</option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea name="body" required minLength={10} maxLength={2000} />
        </label>
        <button className="btn" type="submit">Store message</button>
      </form>
    </article>
  );
}
