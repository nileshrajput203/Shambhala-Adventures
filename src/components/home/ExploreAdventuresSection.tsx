"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowUpRight, Crosshair } from "lucide-react";
import { phase1Activities } from "@/config/activities";
import { SplitTextReveal } from "@/components/motion/GsapEngine";
import { useComingSoonModal } from "@/components/ui/ComingSoonModalContext";

export function ExploreAdventuresSection() {
  const [activeSlug, setActiveSlug] = useState<string>(phase1Activities[0].slug);
  const { openComingSoon } = useComingSoonModal();
  const activeActivity =
    phase1Activities.find((a) => a.slug === activeSlug) ?? phase1Activities[0];

  return (
    <section
      id="adventures"
      className="relative bg-charcoal py-20 text-ivory sm:py-28 lg:py-32 sh-grain"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-6 border-b border-sand/20 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange">
                Outdoor Arenas
              </span>
              <span className="inline-flex items-center gap-1.5 border border-orange/45 bg-orange/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-orange">
                <AlertTriangle className="h-3 w-3 animate-pulse" />
                Coming Soon · Under Construction
              </span>
            </div>
            <SplitTextReveal
              text="Four Arenas in One Location."
              as="h2"
              className="mt-3 display-section font-extrabold text-ivory"
            />
          </div>
          <div className="max-w-md space-y-3">
            <p className="text-sm leading-relaxed text-ivory/75">
              Play team paintball across wooden cover or test your focus at target shooting,
              archery, and bowling-machine cricket — launching soon in Palghar.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  openComingSoon({
                    activity: "All Coming Soon Arenas",
                    source: "explore_adventures_header",
                  })
                }
                className="inline-flex items-center gap-2 bg-orange px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-charcoal hover:bg-orange-bright transition-colors cursor-pointer"
              >
                Enquire Now
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <Link
                href="/adventures"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sand hover:text-orange transition-colors"
              >
                See All Activities
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Interactive Editorial Index + Sticky Visual Stage */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Interactive Activity List */}
          <div className="lg:col-span-6 divide-y divide-sand/15 border-b border-sand/15">
            {phase1Activities.map((activity) => {
              const isActive = activity.slug === activeActivity.slug;
              return (
                <div
                  key={activity.id}
                  onMouseEnter={() => setActiveSlug(activity.slug)}
                  className={`group py-7 transition-colors ${
                    isActive ? "opacity-100" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveSlug(activity.slug)}
                      className="text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isActive ? "text-orange" : "text-sand/70"
                          }`}
                        >
                          {activity.indexLabel}
                        </span>
                        <h3
                          className={`font-display text-3xl font-extrabold uppercase tracking-tight transition-colors sm:text-4xl lg:text-5xl ${
                            isActive ? "text-orange" : "text-ivory group-hover:text-sand"
                          }`}
                        >
                          {activity.name}
                        </h3>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        openComingSoon({
                          activity: activity.name,
                          source: `explore_row_arrow_${activity.slug}`,
                        })
                      }
                      aria-label={`Enquire about ${activity.name}`}
                      className={`mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center border transition-all cursor-pointer ${
                        isActive
                          ? "border-orange bg-orange text-charcoal"
                          : "border-sand/25 text-ivory hover:border-orange hover:text-orange"
                      }`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Mobile Preview Image + Always-Clear Info */}
                  <div
                    className={`mt-4 space-y-4 overflow-hidden transition-all duration-300 ${
                      isActive ? "block" : "hidden lg:block lg:max-h-0 lg:opacity-0 lg:mt-0"
                    }`}
                  >
                    <p className="text-sm leading-relaxed text-ivory/80 sm:text-base">
                      {activity.summary}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activity.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="border border-sand/20 bg-olive/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-sand"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Mobile Inline Blank Grey Preview */}
                    <button
                      type="button"
                      onClick={() =>
                        openComingSoon({
                          activity: activity.name,
                          source: `explore_mobile_preview_${activity.slug}`,
                        })
                      }
                      aria-label={`Enquire about ${activity.name}`}
                      className="relative block aspect-[4/3] w-full overflow-hidden border border-sand/20 bg-[#D8D8D3] lg:hidden cursor-pointer"
                    />

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          openComingSoon({
                            activity: activity.name,
                            source: `explore_item_enquire_${activity.slug}`,
                          })
                        }
                        className="inline-flex items-center gap-2 bg-orange px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-charcoal hover:bg-orange-bright transition-colors cursor-pointer"
                      >
                        Enquire Now
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                      <Link
                        href={`/adventures/${activity.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sand hover:text-orange transition-colors"
                      >
                        Explore {activity.shortTitle}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Sticky Dynamic Stage */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <button
              type="button"
              onClick={() =>
                openComingSoon({
                  activity: activeActivity.name,
                  source: `explore_stage_${activeActivity.slug}`,
                })
              }
              data-cursor="ENQUIRE"
              className="group relative block aspect-[4/3] w-full overflow-hidden border border-sand/20 bg-[#D8D8D3] text-left cursor-pointer"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-transparent"
              />
              <div className="absolute top-5 left-5 inline-flex items-center gap-1.5 border border-orange/50 bg-charcoal/85 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-orange">
                <AlertTriangle className="h-3 w-3 animate-pulse" />
                Coming Soon
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-orange">
                    <Crosshair className="h-3.5 w-3.5" />
                    Arena {activeActivity.indexLabel}
                  </span>
                  <p className="mt-1 font-display text-3xl font-extrabold uppercase text-ivory">
                    {activeActivity.tagline}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-orange px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-charcoal transition-colors group-hover:bg-orange-bright">
                  Enquire Now
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
            <p className="mt-2.5 font-mono text-[11px] text-sand/65">
              {activeActivity.heroImage.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
