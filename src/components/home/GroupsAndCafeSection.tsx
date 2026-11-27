import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Coffee, Trees, Users } from "lucide-react";
import { mediaAssets } from "@/config/media";
import { cafeGardenData } from "@/config/activities";
import { ImageMaskReveal, SplitTextReveal } from "@/components/motion/GsapEngine";

const groupCategories = [
  {
    name: "Friends' Outings",
    detail: "Squad paintball skirmishes, bowling-machine rivalries, and weekend laughs.",
  },
  {
    name: "Family Visits",
    detail: "Approachable archery, supervised target shooting, and garden seating for everyone.",
  },
  {
    name: "College Groups",
    detail: "High-energy outdoor day trips from Mumbai, Thane, Vasai-Virar, and Palghar.",
  },
  {
    name: "Corporate Teams",
    detail: "Team strategy, communication under pressure, and relaxed post-session dining.",
  },
  {
    name: "Birthday Celebrations",
    detail: "Memorable outdoor milestones built around shared competition instead of indoor halls.",
  },
];

export function GroupsAndCafeSection() {
  return (
    <>
      {/* SECTION 6: GROUP EXPERIENCES */}
      <section className="bg-charcoal py-20 text-ivory sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange">
                <Users className="h-3.5 w-3.5" />
                Groups &amp; Outings
              </span>
              <SplitTextReveal
                text="Bring Your Friends, Family, or Team."
                as="h2"
                className="display-section font-extrabold text-ivory"
              />
              <p className="text-base leading-relaxed text-ivory/75">
                Plan a college trip, a corporate day out near Mumbai, or a birthday weekend with
                close friends. All four activities and the garden sit inside one compound.
              </p>

              <ul className="divide-y divide-sand/15 border-y border-sand/15">
                {groupCategories.map((group) => (
                  <li key={group.name} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <span className="font-display text-xl font-bold uppercase text-sand">
                      {group.name}
                    </span>
                    <span className="text-xs text-ivory/70 sm:text-right max-w-sm">
                      {group.detail}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/experiences"
                  className="inline-flex items-center gap-2 bg-orange px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-charcoal hover:bg-orange-bright transition-colors"
                >
                  Explore Group Outings
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact?type=Group%20%2F%20Corporate"
                  className="inline-flex items-center gap-2 border border-sand/35 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-ivory hover:border-orange hover:text-orange transition-colors"
                >
                  Enquire For Your Group
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageMaskReveal>
                <div className="relative aspect-[16/11] w-full overflow-hidden border border-sand/20">
                  <Image
                    src={mediaAssets.groupExperience.src}
                    alt={mediaAssets.groupExperience.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </ImageMaskReveal>
              <p className="mt-2.5 font-mono text-[11px] text-sand/65">
                {mediaAssets.groupExperience.caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CAFÉ AND GARDEN */}
      <section className="bg-ivory py-20 text-charcoal sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <ImageMaskReveal>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={cafeGardenData.heroImage.src}
                    alt={cafeGardenData.heroImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-cover"
                  />
                </div>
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
