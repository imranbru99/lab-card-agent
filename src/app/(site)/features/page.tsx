import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";
import { brand } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Features",
  description: "Cards, ticks, observations, LAB_WORD, wordEnabled, CSV, roles, and a dark or light bench.",
};

const features = [
  ["Stored cards", "Each card keeps a title, a tool word, ordered steps, and one expected word. The desk stores the writing. It does not open a camera."],
  ["Ticks", "A learner presses Tick on a step. The step remembers the time. Editing the step lines replaces ticks. Leaving the lines alone keeps them."],
  ["Observations", "The note is a sentence the learner types. Saving it queues LAB_WORD. The job does not invent the sentence the learner wrote."],
  ["LAB_WORD", "The job files one of two fixed sentences. The in-note sentence means the expected word stood alone in the observation. The other sentence means it did not."],
  ["wordEnabled", "The flag is an office setting. On, the job may file a line. Off, the job skips and leaves filings untouched."],
  ["CSV", "Cards, notes, and filings download as CSV. A learner receives their own rows. Staff and administrators receive the desk."],
  ["Roles", "Administrators change roles and delete users. Staff cannot do either of those, and the refusal is in the server action. Learners write their own cards."],
  ["Light and dark", "The bench is white with blue tape in the light theme, and a night bench with the same tape in the dark theme. The choice is kept in this browser."],
];

export default async function FeaturesPage() {
  const desk = await brand();
  return (
    <article className="wrap section">
      <PageIntro
        kicker="Features"
        title="What the desk actually does"
        lede={`${CAMERA_LINE} wordEnabled is ${desk.wordEnabled ? "on" : "off"}.`}
      />
      <div className="grid-2">
        {features.map(([title, body]) => (
          <article className="card" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
