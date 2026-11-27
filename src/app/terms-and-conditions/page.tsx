import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/config/site";

export const metadata = buildPageMetadata({
  title: "Terms and Conditions | Shambhala Adventures",
  description:
    "Grounds guidelines and participation terms for visitors at Shambhala Adventures, Palghar.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Grounds Guidelines"
        title="Terms & Conditions."
        description="Participation, safety, and booking guidelines for visitors at Shambhala Adventures."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions" },
        ]}
      />

      <section className="bg-ivory py-16 text-charcoal sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-sm leading-relaxed text-olive/90">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-charcoal">
              1. Activity Participation &amp; Safety Compliance
            </h2>
            <p>
              All visitors participating in Paintball Arena, Target Shooting, Archery, or
              Cricket Practice Machine sessions at {siteConfig.brandName} must attend the
              on-site safety briefing, wear mandatory protective equipment, and follow
              supervisor instructions at all times.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-charcoal">
              2. Enquiries &amp; Slot Confirmation
            </h2>
            <p>
              Website enquiry submissions represent an expression of interest and are confirmed
              once availability and timings are agreed directly with the Shambhala Adventures
              team.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-charcoal">
              3. Equipment Care &amp; Footwear
            </h2>
            <p>
              Visitors must wear closed-toe footwear inside active zones and handle all
              markers, bows, targets, and cricket equipment as instructed by range marshals.
              Staff may pause any round where safety rules are not followed.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
