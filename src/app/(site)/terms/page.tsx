import type { Metadata } from "next";
import { PageIntro, Prose } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Lab Card desk. The product stores cards and does not take payment.",
};

export default function TermsPage() {
  return (
    <article className="narrow section">
      <PageIntro kicker="Terms" title="Using the desk" lede={CAMERA_LINE} />
      <Prose
        text={`Use the desk to store cards, tick steps, and type observations. New registrations are learners. An administrator assigns staff or administrator roles.

Do not treat the kitchen card as a laboratory method. It is a writing example about baking soda and kitchen vinegar in an open glass. The product does not describe other procedures.

Plan prices on the pricing page are labels. This install does not take payment and does not open a checkout.

Staff cannot edit roles or delete users. That rule is enforced in the server actions. Trying to post a different role or a delete as staff is refused.

The journal is writing about this desk. It is not a promise that a future version will add a camera, email, or a live model.`}
      />
    </article>
  );
}
