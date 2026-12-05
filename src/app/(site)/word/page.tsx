import type { Metadata } from "next";
import { PageIntro, Prose } from "@/components/bits";
import { CAMERA_LINE, FOAM_NOTE, IN_NOTE, NOT_IN_NOTE, STILL_NOTE } from "@/lib/constants";
import { brand } from "@/lib/settings";

export const metadata: Metadata = {
  title: "LAB_WORD",
  description: "LAB_WORD files a sentence when an observation contains the card's expected word as a whole word.",
};

export default async function WordPage() {
  const desk = await brand();
  return (
    <article className="narrow section">
      <PageIntro
        kicker="LAB_WORD"
        title="The card's word, as a whole word"
        lede={`${CAMERA_LINE} wordEnabled is ${desk.wordEnabled ? "on" : "off"}.`}
      />
      <Prose
        text={`Saving an observation queues LAB_WORD. When the job runs and wordEnabled is on, it compares the note with the card's expected word.

If the observation contains that word as a whole word, the filed sentence is: ${IN_NOTE}

If it does not, the filed sentence is: ${NOT_IN_NOTE}

Capital letters do not matter. Foam and foam are the same word when they stand alone. A longer word is not a match. Foamy is not foam. Seafoam is not foam.

The seeded note "${FOAM_NOTE}" files the in-note sentence. The seeded note "${STILL_NOTE}" files the not-in-note sentence.

When wordEnabled is off, the job finishes and files nothing. Notes and older filings stay where they are. An administrator turns the flag back on from settings, then queues any note that still has no filing.`}
      />
    </article>
  );
}
