import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";

export const metadata = buildPageMetadata({
  title: "Cancellation Policy | Shambhala Adventures",
  description:
    "Rescheduling, weather contingency, and cancellation guidelines for Shambhala Adventures in Palghar.",
  path: "/cancellation-policy",
});

export default function CancellationPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Booking Policy"
        title="Cancellation Policy."
        description="Rescheduling, group changes, and weather guidelines for outdoor sessions in Palghar."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Cancellation Policy", path: "/cancellation-policy" },
        ]}
      />

      <section className="bg-ivory py-16 text-charcoal sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-sm leading-relaxed text-olive/90">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-charcoal">
              1. Rescheduling &amp; Cancellations
            </h2>
            <p>
              Because outdoor activities depend on slot allocation and group headcount, please
              reach out via phone or WhatsApp (+91 87664 43764) as early as possible if you
              need to change your date or group size. Specific rescheduling terms are shared
              when confirming your booking.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-charcoal">
              2. Rain &amp; Weather Conditions
            </h2>
            <p>
              During heavy rain or unsafe ground conditions in Palghar, outdoor sessions may be
              paused or moved to an alternate slot or date in coordination with your group.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
