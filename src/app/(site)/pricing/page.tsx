import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageIntro } from "@/components/bits";
import { CAMERA_LINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Plan labels for Lab Card. This install does not take payment or open a checkout.",
};

export default async function PricingPage() {
  const plans = await prisma.plan.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } });
  return (
    <article className="wrap section">
      <PageIntro
        kicker="Pricing"
        title="Labels, not a checkout"
        lede={`${CAMERA_LINE} This install stores the plan text and does not take payment.`}
      />
      <div className="grid-3">
        {plans.map((plan) => (
          <article className="card" key={plan.id}>
            <p className="kicker">{plan.audience}</p>
            <h2>{plan.name}</h2>
            <p className="stat"><strong>{plan.priceLabel}</strong></p>
            <p>{plan.detail}</p>
            <ul>
              {plan.features.split("|").map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="lede">Write to the office from the contact page if you want a role on this desk. <Link href="/contact">Contact</Link></p>
    </article>
  );
}
