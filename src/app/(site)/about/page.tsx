import type { Metadata } from "next";
import { PageIntro, Prose } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";
import { brand } from "@/lib/settings";

export const metadata: Metadata = {
  title: "About",
  description: "Lab Card is a writing desk for one kitchen card. It stores the card and does not open a camera.",
};

export default async function AboutPage() {
  const desk = await brand();
  return (
    <article className="narrow section">
      <PageIntro kicker="About" title="A desk for one kitchen card" lede={CAMERA_LINE} />
      <Prose
        text={`${desk.companyName} keeps a title, a tool word, ordered steps, and one expected word. The learner ticks the steps and types an observation. LAB_WORD then files a sentence about whether that expected word is in the note.

The card this product describes is vinegar and baking soda in an open drinking glass. The tool word is glass. The expected word is foam. An adult stays with a young learner. The glass is not heated. The bench is wiped when the looking is done.

There is no camera, no upload, no checkout, and no live model. A contact message is stored for a person to read. The support address is ${desk.supportEmail}.

Imran Ahmed publishes this desk. The journal explains the whole-word rule, the roles, and the wordEnabled flag.`}
      />
    </article>
  );
}
