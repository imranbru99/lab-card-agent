import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { CAMERA_LINE, IN_NOTE, NOT_IN_NOTE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about Lab Card, LAB_WORD, wordEnabled, roles, and the camera boundary.",
};

const faqs = [
  ["What does a card hold?", "A title, a tool word, ordered steps, and one expected word. The kitchen card's tool word is glass and its expected word is foam."],
  ["What does LAB_WORD file?", `If the observation contains the expected word as a whole word, it files "${IN_NOTE}" Otherwise it files "${NOT_IN_NOTE}"`],
  ["Does foamy count as foam?", "No. The letters have to stand alone. Foamy and seafoam are different words."],
  ["What does wordEnabled do?", "When it is on, LAB_WORD may file a line. When it is off, the job skips and does not replace a filing."],
  ["Does this open a camera?", CAMERA_LINE],
  ["Is there a checkout?", "No. Plan labels are text. The contact form stores a message. The desk does not send email and does not take payment."],
  ["What can staff change?", "Staff can read cards, answer messages, edit the journal, and run pending jobs. Staff cannot edit roles or delete users. Those refusals happen in the server actions."],
  ["Where do the two seed notes go?", "A foam rose in the glass files the in-note sentence. The glass stayed still files the not-in-note sentence."],
];

export default function FaqPage() {
  return (
    <article className="narrow section">
      <PageIntro kicker="FAQ" title="Questions on the bench" lede={CAMERA_LINE} />
      <div className="stack faq">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </article>
  );
}
