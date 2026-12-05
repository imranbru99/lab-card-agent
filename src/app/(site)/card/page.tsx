import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { CAMERA_LINE, KITCHEN_STEPS, KITCHEN_TITLE, KITCHEN_TOOL, KITCHEN_WORD } from "@/lib/constants";

export const metadata: Metadata = {
  title: "The card",
  description: "A Lab Card has a title, a tool word, ordered steps, and one expected word.",
};

export default function CardPage() {
  return (
    <article className="narrow section">
      <PageIntro
        kicker="The card"
        title="Title, tool word, steps, expected word"
        lede={CAMERA_LINE}
      />
      <div className="stack">
        <p>The title names the card. On the kitchen card it is {KITCHEN_TITLE}.</p>
        <p>The tool word names the object on the bench. It is one word of letters. On the kitchen card the tool word is {KITCHEN_TOOL}.</p>
        <p>The steps are an ordered list. The learner ticks them in the order they are stored. Changing the lines replaces the ticks. Leaving the lines as they are keeps the ticks.</p>
        <p>The expected word is the single word LAB_WORD will look for. On the kitchen card it is {KITCHEN_WORD}.</p>
        <ol className="steps">
          {KITCHEN_STEPS.map((step, index) => (
            <li className="step" key={step}>
              <span className="step-no">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
