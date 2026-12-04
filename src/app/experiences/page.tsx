import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Cake, GraduationCap, HeartHandshake, Users } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { mediaAssets } from "@/config/media";
import { VisitActionButtons } from "@/components/ui/VisitActionButtons";

export const metadata = buildPageMetadata({
  title: "Group Experiences, Corporate Outings & College Trips in Palghar",
  description:
    "Host friends' outings, family visits, college trips, corporate team-building days, and birthday celebrations at Shambhala Adventures near Shambhala Farms, Palghar.",
  path: "/experiences",
  image: "/images/archery-poster.jpg",
});

const groupProfiles = [
  {
    icon: Users,
    title: "Friends' Outings",
    typeParam: "Friends' Outing",
    description:
      "Trade another mall visit or restaurant table for Paintball rivalries, Archery accuracy bets, and Cricket Practice overs with your squad.",
  },
  {
    icon: HeartHandshake,
    title: "Family Visits",
    typeParam: "Family Visit",
    description:
      "Multi-generational comfort: approachable Target Shooting and Archery paired with shaded Café & Garden outdoor seating for everyone to relax.",
  },
  {
    icon: GraduationCap,
    title: "College Groups",
    typeParam: "College Group",
    description:
      "An outdoor day-trip spot within easy reach of Mumbai, Thane, Vasai-Virar, and Palghar campuses for paintball, archery, shooting, and cricket.",
  },
  {
    icon: Briefcase,
    title: "Corporate Outings",
    typeParam: "Group / Corporate",
    description:
      "Move teams outside conference rooms into tactical Paintball coordination, friendly competitions, and open-air garden downtime.",
  },
  {
    icon: Cake,
    title: "Birthday Celebrations",
    typeParam: "Birthday / Celebration",
    description:
      "Celebrate milestones outdoors with active sessions across all four arenas followed by refreshments in the garden.",
  },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Group Outings · Palghar"
        title="Adventures Built For Every Crew."
        description="Whether you are five friends visiting from Mumbai or a full corporate or college group, Shambhala Adventures gives everyone something active to play together."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Group Experiences", path: "/experiences" },
        ]}
        image={mediaAssets.groupExperience}
      >
        <Link
          href="/contact?type=Group%20%2F%20Corporate"
          className="inline-flex items-center gap-2 bg-orange px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-charcoal hover:bg-orange-bright transition-colors"
        >
          Enquire For Group Visits
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="bg-ivory py-20 text-charcoal sm:py-28 sh-topo-light">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Group Visits
            </span>
            <h2 className="mt-3 display-section font-extrabold text-charcoal">
              Who Visits Shambhala?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-olive/80">
              We plan group schedules around your headcount and chosen activities. Share your
              visitor count and preferred date to lock in a slot.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {groupProfiles.map((profile) => {
              const Icon = profile.icon;
              return (
                <article
                  key={profile.title}
                  className="flex flex-col justify-between border border-olive/20 bg-sand-soft/20 p-7"
                >
                  <div>
                    <Icon className="h-6 w-6 text-orange" />
                    <h3 className="mt-5 font-display text-3xl font-bold uppercase text-charcoal">
                      {profile.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-olive/85">
                      {profile.description}
                    </p>
                  </div>
                  <Link
                    href={`/contact?type=${encodeURIComponent(profile.typeParam)}`}
                    className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-orange hover:text-charcoal transition-colors"
                  >
                    Plan {profile.title}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}

            {/* Visual Anchor Card */}
            <div className="relative overflow-hidden bg-olive text-ivory p-7 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sand">
                  Quick Coordination
                </span>
                <h3 className="mt-3 font-display text-3xl font-extrabold uppercase text-ivory">
                  Custom Squad Scheduling
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                  Combine Paintball, Target Shooting, Archery, Cricket Practice, and Café
                  &amp; Garden breaks around your group&apos;s arrival time.
                </p>
              </div>
              <div className="mt-6">
                <VisitActionButtons
                  variant="compact"
                  message="Hi Shambhala Adventures, we are planning a group visit in Palghar and would like to discuss options."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-16 text-ivory sh-tactical-grid">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[440px] overflow-hidden border border-sand/20">
            <Image
              src={mediaAssets.paintballArena.src}
              alt={mediaAssets.paintballArena.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-orange">
              All-in-One Day Out
            </span>
            <h2 className="display-section font-extrabold text-ivory">
              From Paintball Rounds to Garden Breaks.
            </h2>
            <p className="text-base leading-relaxed text-ivory/75">
              Every group moves at a different pace: some want intense Paintball rounds while
              others prefer Archery or relaxing in the Café &amp; Garden. Keeping everything
              in one compound lets everyone stay together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-orange px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-charcoal hover:bg-orange-bright transition-colors"
            >
              Request Group Enquiry
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
