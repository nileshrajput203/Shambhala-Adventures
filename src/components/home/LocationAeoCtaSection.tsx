import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton, SplitTextReveal } from "@/components/motion/GsapEngine";
import { EnquireTriggerButton } from "@/components/ui/EnquireTriggerButton";

export function LocationAeoCtaSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-32 sh-topo-dark">
      <div className="relative mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sand">
          Near Shambhala Farms · Palghar · Maharashtra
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
            <EnquireTriggerButton
              source="location_aeo_cta"
              className="inline-flex items-center gap-2.5 bg-orange px-9 py-4.5 text-xs font-bold uppercase tracking-[0.2em] text-charcoal hover:bg-orange-bright transition-colors"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" />
            </EnquireTriggerButton>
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
  );
}
