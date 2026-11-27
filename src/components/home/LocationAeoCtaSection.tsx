import React from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, MapPin, Navigation } from "lucide-react";
import { siteConfig } from "@/config/site";
import { allFaqs } from "@/config/faqs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { VisitActionButtons } from "@/components/ui/VisitActionButtons";
import { MagneticButton, SplitTextReveal } from "@/components/motion/GsapEngine";

export function LocationAeoCtaSection() {
  const topFaqs = allFaqs.slice(0, 5);

  return (
    <>
      {/* AEO & GEO QUICK ANSWER + LOCATION SECTION */}
      <section className="bg-ivory py-20 text-charcoal sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Location & Map Block */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 border border-olive/25 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-olive">
                <MapPin className="h-3.5 w-3.5 text-orange" />
                Location &amp; Access
              </span>

              <SplitTextReveal
                text="Near Sambala Farms, Palghar."
                as="h2"
                className="display-section font-extrabold text-charcoal"
              />

              <p className="text-base leading-relaxed text-olive/85">
                Easy to reach for day trips from{" "}
                <strong className="font-semibold text-charcoal">
                  Palghar, Thane, Vasai-Virar, Boisar, and Mumbai
                </strong>
                . Set amidst open greenery away from city noise, Shambhala Adventures brings
                four outdoor activities and a shaded garden café into one spot.
              </p>

              {/* Map Container */}
              <div className="overflow-hidden border border-olive/20 bg-olive text-ivory">
                {siteConfig.location.mapsEmbedUrl ? (
                  <iframe
                    title="Shambhala Adventures Palghar Location Map"
                    src={siteConfig.location.mapsEmbedUrl}
                    className="h-72 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="flex flex-col justify-between p-6 sm:p-8 min-h-[260px] bg-olive-deep">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-orange">
                          Grounds Address
                        </span>
                        <p className="mt-2 font-display text-2xl font-bold uppercase text-ivory">
                          {siteConfig.location.fullAddress}
                        </p>
                      </div>
                      <Compass className="h-7 w-7 text-sand/70 shrink-0" />
                    </div>
                    <div className="mt-6 border-t border-sand/15 pt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <span className="font-mono text-[11px] text-sand/80">
                        Message on WhatsApp for the exact location pin
                      </span>
                      <Link
                        href="/visit"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange hover:underline shrink-0"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        Visit Guide
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-charcoal p-6 text-ivory">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sand mb-3">
                  Quick Enquiry &amp; Directions
                </p>
                <VisitActionButtons />
              </div>
            </div>

            {/* FAQ Block */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block border border-olive/25 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-olive">
                Visitor FAQs
              </span>
              <h2 className="display-section font-extrabold text-charcoal">
                Before You Visit.
              </h2>
              <p className="text-sm leading-relaxed text-olive/80 sm:text-base">
                Quick answers about activities, safety gear, and group bookings in Palghar.
              </p>

              <FaqAccordion items={topFaqs} theme="light" />

              <div className="pt-2">
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-olive hover:text-orange transition-colors"
                >
                  Read All Visitor FAQs
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-32">
        <div className="relative mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sand">
            Near Sambala Farms · Palghar · Maharashtra
          </span>
          <SplitTextReveal
            text="Spend the Day Outdoors in Palghar."
            as="h2"
            className="mx-auto mt-5 max-w-5xl display-hero font-extrabold text-ivory"
          />
          <p className="mx-auto mt-6 max-w-xl text-base text-ivory/75 sm:text-lg">
            Bring your friends, family, or office crew for Paintball, Target Shooting,
            Archery, Cricket Practice, and open-air Café &amp; Garden time.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-orange px-9 py-4.5 text-xs font-bold uppercase tracking-[0.2em] text-charcoal hover:bg-orange-bright transition-colors"
              >
                Plan Your Visit
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <Link
              href="/adventures"
              className="inline-flex items-center gap-2 border border-sand/35 px-8 py-4.5 text-xs font-bold uppercase tracking-[0.2em] text-ivory hover:border-orange hover:text-orange transition-colors"
            >
              Explore All Activities
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
