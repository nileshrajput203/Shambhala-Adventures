import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/config/site";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Shambhala Adventures",
  description:
    "How Shambhala Adventures handles visitor enquiry information and contact details.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Visitor Information"
        title="Privacy Policy."
        description="How we handle the contact and booking details you share with Shambhala Adventures."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]}
      />

      <section className="bg-ivory py-16 text-charcoal sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-sm leading-relaxed text-olive/90">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-charcoal">
              1. Information Collected via Enquiries
            </h2>
            <p>
              When you submit a visit enquiry on {siteConfig.brandName}, we collect only the
              details you provide (such as your name, phone number, optional email address,
              preferred visit date, visitor count, and chosen activities) to coordinate your
              visit.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-charcoal">
              2. Use of Information
            </h2>
            <p>
              Enquiry details are used solely to reply to booking requests, share directions
              and slot availability, and prepare equipment for your group. We do not sell or
              rent visitor contact details to third parties.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-charcoal">
              3. Cookies &amp; Site Analytics
            </h2>
            <p>
              Basic aggregate site metrics may be used to understand page performance and
              improve visitor information. No payment card details are collected on this site.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-charcoal">
              4. Contact for Privacy Requests
            </h2>
            <p>
              Address: {siteConfig.location.fullAddress}. Phone / WhatsApp:{" "}
              {siteConfig.contact.phone ?? "+91 87664 43764"}
              {siteConfig.contact.email ? ` · Email: ${siteConfig.contact.email}` : "."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
