import type { Metadata } from "next";
import { PageIntro, Prose } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Keyboard access, visible focus, and a dark or light bench on Lab Card.",
};

export default function AccessibilityPage() {
  return (
    <article className="narrow section">
      <PageIntro kicker="Accessibility" title="A bench you can read" lede={CAMERA_LINE} />
      <Prose
        text={`A skip link moves to the main content. Forms have labels. Tick buttons expose whether a step is pressed. Focus is drawn in the tape blue.

The theme control switches between a white bench and a night bench. The choice is stored in this browser. If you have not chosen, the desk follows your system setting.

The tape mark is decorative. The name Lab Card is text beside it.

If a page blocks you, write through the contact form or to me@imrandev.bd and name the page.`}
      />
    </article>
  );
}
