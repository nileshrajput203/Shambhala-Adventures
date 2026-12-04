import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MagneticButton, SplitTextReveal } from "@/components/motion/GsapEngine";
import { EnquireTriggerButton } from "@/components/ui/EnquireTriggerButton";

export function LocationAeoCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-sand/15 bg-charcoal py-16 text-ivory sm:py-20 sh-topo-dark">
      <div className="relative mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sand">
          Near Shambhala Farms · Palghar
        </span>
        <SplitTextReveal
          text="Spend the Day Outdoors in Palghar."
          as="h2"
          className="mx-auto mt-4 max-w-4xl display-hero font-extrabold text-ivory"
        />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton>
            <EnquireTriggerButton
              source="location_aeo_cta"
              className="inline-flex items-center gap-2.5 bg-orange px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] text-charcoal hover:bg-orange-bright transition-colors"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" />
            </EnquireTriggerButton>
          </MagneticButton>
          <Link
            href="/adventures"
            className="inline-flex items-center gap-2 border border-sand/35 px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-ivory hover:border-orange hover:text-orange transition-colors"
          >
            Explore Activities
          </Link>
          {siteConfig.location.mapsUrl && (
            <a
              href={siteConfig.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-sand/35 px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-ivory hover:border-orange hover:text-orange transition-colors"
            >
              <MapPin className="h-4 w-4 text-orange" />
              Google Maps
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
