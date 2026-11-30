import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { allFaqs } from "@/config/faqs";
import { buildFAQSchema, buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/seo/StructuredData";
import { PageHero } from "@/components/layout/PageHero";
import { FaqFilterView } from "@/components/faq/FaqFilterView";

export const metadata = buildPageMetadata({
  title: "Frequently Asked Questions (FAQs) | Shambhala Adventures Palghar",
  description:
    "Verified answers about Paintball, Target Shooting, Archery, Cricket Practice, group bookings, safety protocols, and visiting Shambhala Adventures in Palghar.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <StructuredData data={buildFAQSchema(allFaqs)} />

      <PageHero
        eyebrow="Visitor Answers"
        title="Frequently Asked Questions."
        description="Answers about our outdoor activities, safety gear, group bookings, and reaching Shambhala Adventures near Shambhala Farms, Palghar."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
      />

      <section className="bg-ivory py-16 text-charcoal sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FaqFilterView />
          </div>

          <aside className="lg:col-span-4">
            <div className="bg-charcoal p-7 text-ivory space-y-5 lg:sticky lg:top-28">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-orange">
                Still Have Questions?
              </span>
              <h2 className="font-display text-3xl font-extrabold uppercase text-ivory">
                Ask Our Team Directly.
              </h2>
              <p className="text-sm leading-relaxed text-ivory/75">
                Need exact operating timings, rates, or custom group arrangements for a
                college or corporate visit? Send us an enquiry and we&apos;ll reply with
                verified details.
              </p>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 bg-orange py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-charcoal hover:bg-orange-bright transition-colors"
              >
                Plan Your Visit
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
