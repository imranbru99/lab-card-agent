import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/session";
import { PageIntro } from "@/components/bits";
import { FlashQuery } from "@/components/flash";
import { updatePlan } from "@/server/content-actions";

export const metadata: Metadata = { title: "Plans", description: "Plan labels. Lab Card does not take payment." };

export default async function PlansPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  const plans = await prisma.plan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <section className="wrap section">
      <FlashQuery searchParams={searchParams} />
      <PageIntro kicker="Plans" title="Labels only" lede="These rows describe the desk. There is no checkout." />
      <div className="stack">
        {plans.map((plan) => (
          <form action={updatePlan} className="form-card card" key={plan.id}>
            <h2>{plan.name}</h2>
            <p className="muted">{plan.audience}</p>
            <input type="hidden" name="id" value={plan.id} />
            <label>
              Price label
              <input name="priceLabel" defaultValue={plan.priceLabel} required maxLength={40} disabled={actor.role !== "ADMIN"} />
            </label>
            <label>
              Detail
              <textarea name="detail" defaultValue={plan.detail} required disabled={actor.role !== "ADMIN"} />
            </label>
            <label className="check">
              <input type="checkbox" name="active" value="on" defaultChecked={plan.active} disabled={actor.role !== "ADMIN"} />
              Shown on the pricing page
            </label>
            <p>{plan.features.split("|").join(" · ")}</p>
            {actor.role === "ADMIN" ? <button className="btn" type="submit">Save plan</button> : <p>Only an administrator can edit plans.</p>}
          </form>
        ))}
      </div>
    </section>
  );
}
