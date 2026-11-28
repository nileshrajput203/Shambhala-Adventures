import React from "react";
import Link from "next/link";
import { ArrowUpRight, Coffee, Trees } from "lucide-react";
import { cafeGardenData } from "@/config/activities";
import { ImageMaskReveal, SplitTextReveal } from "@/components/motion/GsapEngine";

export function GroupsAndCafeSection() {
  return (
    <>
      {/* SECTION 7: CAFÉ AND GARDEN */}
      <section className="border-t border-olive/15 bg-ivory py-20 text-charcoal sm:py-28 lg:py-32 sh-topo-light">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <ImageMaskReveal>
                <div
                  role="img"
                  aria-label={cafeGardenData.heroImage.alt}
                  className="aspect-[16/10] w-full border border-charcoal/15 bg-[#D8D8D3]"
                />
              </ImageMaskReveal>
              <p className="mt-2.5 font-mono text-[11px] text-olive/65">
                {cafeGardenData.heroImage.caption}
              </p>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-2 border border-olive/25 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-olive">
                <Coffee className="h-3.5 w-3.5 text-orange" />
                Café &amp; Garden
              </span>
              <SplitTextReveal
                text="Take a Break in the Garden."
                as="h2"
                className="display-section font-extrabold text-charcoal"
              />
              <p className="text-base leading-relaxed text-olive/85">
                {cafeGardenData.summary}
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                {cafeGardenData.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 border border-olive/15 bg-sand-soft/20 p-3 text-xs font-semibold text-olive"
                  >
                    <Trees className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/cafe-garden"
                  className="inline-flex items-center gap-2 bg-olive px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-ivory hover:bg-orange hover:text-charcoal transition-colors"
                >
                  Discover Café &amp; Garden
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
