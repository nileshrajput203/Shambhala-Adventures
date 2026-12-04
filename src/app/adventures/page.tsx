import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Coffee } from "lucide-react";
import { phase1Activities, cafeGardenData } from "@/config/activities";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ImageMaskReveal } from "@/components/motion/GsapEngine";
import { EnquireTriggerButton } from "@/components/ui/EnquireTriggerButton";
import { mediaAssets } from "@/config/media";

export const metadata = buildPageMetadata({
  title: "Adventure Activities in Palghar | Paintball, Archery, Target Shooting & Cricket",
  description:
    "Explore outdoor adventure activities at Shambhala Adventures in Palghar near Mumbai: Paintball Arena, Target Shooting, Archery, Cricket Practice Machine, plus Café & Garden.",
  path: "/adventures",
});

export default function AdventuresOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Activity Lineup"
        title="Four Arenas. Open Grounds."
        description="Every activity at Shambhala Adventures is built outdoors near Shambhala Farms, Palghar, bringing team paintball, target sports, and cricket practice into one compound."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Adventures", path: "/adventures" },
        ]}
        image={mediaAssets.heroAdventure}
      >
        <div className="flex flex-wrap gap-2.5">
          {phase1Activities.map((act) => (
            <a
              key={act.id}
              href={`#${act.slug}`}
              className="border border-sand/30 bg-charcoal/70 px-4 py-2 font-mono text-xs uppercase tracking-wider text-ivory hover:border-orange hover:text-orange transition-colors"
            >
              {act.indexLabel} / {act.shortTitle}
            </a>
          ))}
        </div>
      </PageHero>

      {/* Alternating Editorial Activity Spreads */}
      <section className="bg-ivory py-20 text-charcoal sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-24">
          {phase1Activities.map((activity, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                id={activity.slug}
                key={activity.id}
                className="grid gap-10 border-b border-olive/15 pb-20 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:items-center"
              >
                <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
                  <ImageMaskReveal>
                    <Link
                      href={`/adventures/${activity.slug}`}
                      data-cursor="EXPLORE"
                      className="group relative mx-auto block aspect-[3/4] w-full max-w-[440px] overflow-hidden bg-olive/10"
                    >
                      <Image
                        src={activity.heroImage.src}
                        alt={activity.heroImage.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                  </ImageMaskReveal>
                  <p className="mt-2 font-mono text-[11px] text-olive/65">
                    {activity.heroImage.caption}
                  </p>
                </div>

                <div className={`lg:col-span-6 space-y-6 ${reverse ? "lg:order-1 lg:pr-8" : "lg:pl-8"}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-orange">
                      ARENA {activity.indexLabel}
                    </span>
                    <span className="h-px flex-1 bg-olive/20" />
                  </div>

                  <h2 className="display-section font-extrabold text-charcoal">
                    {activity.name}
                  </h2>

                  <p className="text-lg font-medium text-olive">{activity.tagline}</p>

                  <p className="text-base leading-relaxed text-olive/80">
                    {activity.summary}
                  </p>

                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activity.highlights.map((h) => (
                      <li
                        key={h}
                        className="border border-olive/15 bg-sand-soft/20 px-3 py-2 text-xs font-semibold text-charcoal"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <Link
                      href={`/adventures/${activity.slug}`}
                      className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-ivory hover:bg-orange hover:text-charcoal transition-colors"
                    >
                      Explore {activity.shortTitle}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <EnquireTriggerButton
                      activity={activity.name}
                      source={`adventures_overview_${activity.slug}`}
                      className="inline-flex items-center gap-2 border border-olive/30 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-charcoal hover:border-orange hover:text-orange transition-colors"
                    >
                      Enquire Now
                    </EnquireTriggerButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Café & Garden + Future Phase Note */}
      <section className="bg-olive py-20 text-ivory sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-orange">
              Between Sessions
            </span>
            <h2 className="display-section font-extrabold text-ivory">
              Recharge at the Café &amp; Garden.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-ivory/80">
              {cafeGardenData.summary}
            </p>
            <Link
              href="/cafe-garden"
              className="inline-flex items-center gap-2 bg-orange px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-charcoal hover:bg-orange-bright transition-colors"
            >
              Visit Café &amp; Garden
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-5 border border-sand/25 bg-olive-deep p-7 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sand">
              <Coffee className="h-4 w-4 text-orange" />
              More On The Grounds
            </div>
            <h3 className="font-display text-2xl font-bold uppercase text-ivory">
              Group Outings &amp; New Additions
            </h3>
            <p className="text-sm leading-relaxed text-ivory/75">
              Right now you can book all four arenas along with our shaded Café &amp; Garden.
              More outdoor activities are planned for later expansion as the grounds grow.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
