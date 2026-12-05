import type { Metadata } from "next";
import { PageIntro, Prose } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Lab Card is a writing desk for a kitchen card. It is not a laboratory manual and it does not open a camera.",
};

export default function DisclaimerPage() {
  return (
    <article className="narrow section">
      <PageIntro kicker="Disclaimer" title="A writing desk, not a lab manual" lede={CAMERA_LINE} />
      <Prose
        text={`Lab Card stores text. It does not watch the bench, open a camera, or judge whether a glass is safe.

The only card the product describes is vinegar and baking soda. Use a clear drinking glass, a spoon of baking soda, and a short splash of kitchen vinegar. An adult stays with a young learner. Do not heat the glass. Wipe the bench when you finish. The product does not describe other procedures.

The filed sentences only say whether the expected word appeared as a whole word in the note. They are not a grade, a measurement, or advice.

Nothing on this desk is medical, legal, or a chemistry course.`}
      />
    </article>
  );
}
