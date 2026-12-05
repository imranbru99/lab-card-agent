import type { Metadata } from "next";
import { PageIntro, Prose } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Lab Card stores: account, cards, observations, filings, and contact messages. No camera and no upload.",
};

export default function PrivacyPage() {
  return (
    <article className="narrow section">
      <PageIntro kicker="Privacy" title="What stays on this desk" lede={CAMERA_LINE} />
      <Prose
        text={`An account stores a name, an email, a title, a role, and a password hash. The session is an httpOnly cookie signed with HS256. It lasts seven days.

A card stores a title, a tool word, an expected word, a short detail, ordered steps, and whether each step is ticked. An observation stores the sentence you typed. A filing stores the LAB_WORD sentence and whether the expected word was present.

Contact messages store the name, email, topic, and body you submit. The desk does not send email. There is no file upload, no camera, and no payment record.

Staff and administrators can read cards across the desk. A learner's CSV contains their own rows. Ask me@imrandev.bd if you want a record reviewed on this install.`}
      />
    </article>
  );
}
