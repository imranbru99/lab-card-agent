import type { Metadata } from "next";
import { PageIntro, Prose } from "@/components/bits";
import { CAMERA_LINE, FOAM_NOTE, IN_NOTE, NOT_IN_NOTE, STILL_NOTE } from "@/lib/constants";
import { wordEnabled } from "@/lib/settings";

export const metadata: Metadata = { title: "Guide", description: "How to use a Lab Card." };

export default async function GuidePage() {
  const enabled = await wordEnabled();
  return (
    <article className="narrow section">
      <PageIntro kicker="Guide" title="How a card moves" lede={CAMERA_LINE} />
      <Prose
        text={`Store a card with a title, a tool word, at least two steps, and one expected word. The kitchen card is already here: vinegar and baking soda, tool word glass, expected word foam.

Tick a step when you have done it. The order on the card is the order of the work. Then type an observation. Saving the note queues LAB_WORD. The line appears after pending jobs run. An administrator uses the button on the jobs page, or the office runs npm run jobs.

wordEnabled is ${enabled ? "on" : "off"}. When it is on, "${FOAM_NOTE}" files "${IN_NOTE}" and "${STILL_NOTE}" files "${NOT_IN_NOTE}". When it is off, the job skips.

The desk stores the card. It does not open a camera. Do not heat the glass. Wipe the bench when you finish.`}
      />
    </article>
  );
}
