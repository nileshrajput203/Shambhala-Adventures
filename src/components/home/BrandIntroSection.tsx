import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Compass, Crown, Users, ArrowUpRight } from "lucide-react";
import { mediaAssets } from "@/config/media";
import {
  SplitTextReveal,
  ImageMaskReveal,
  ParallaxFrame,
} from "@/components/motion/GsapEngine";

const brandPillars = [
  {
    icon: ShieldCheck,
    title: "Safe & Trusted",
    description: "Supervised rounds, safety briefings, and protective gear across every arena.",
  },
  {
    icon: Compass,
    title: "Adventurous & Exciting",
    description: "Four outdoor arenas built for friendly competition and skill.",
  },
  {
    icon: Crown,
    title: "Premium Experience",
    description: "Open-air game zones paired with a shaded Café & Garden.",
  },
  {
    icon: Users,
    title: "For Everyone",
    description: "Open to friends, couples, families, college batches, and corporate teams.",
  },
];

export function BrandIntroSection() {
  return (
    <section
      id="brand-intro"
      className="relative bg-ivory py-20 text-charcoal sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Tagline & Headline */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3">
            <span className="inline-block border border-olive/25 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-olive">
              Palghar, Maharashtra
            </span>
          </div>

          <div className="lg:col-span-9">
            <SplitTextReveal
              text="An Open-Air Adventure Ground Near Shambhala Farms."
              as="h2"
              className="display-section font-extrabold text-charcoal"
            />
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <p className="text-base leading-relaxed text-olive/90 sm:text-lg">
                Shambhala Adventures gives groups from Mumbai, Thane, and Palghar a green outdoor
                spot near <strong className="font-semibold text-charcoal">Shambhala Farms</strong>{" "}
                to put phones away and spend the day playing together.
              </p>
              <div className="space-y-4">
                <p className="text-base leading-relaxed text-olive/80">
                  Move between team paintball games, supervised target shooting, outdoor archery,
                  and bowling-machine cricket, then cool off in our Café &amp; Garden seating area.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-orange hover:text-charcoal transition-colors"
                >
                  About Shambhala
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Photography Composition */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <ImageMaskReveal>
              <ParallaxFrame className="relative aspect-[16/10] w-full bg-olive/10">
                <Image
                  src={mediaAssets.shambhalaGrounds.src}
                  alt={mediaAssets.shambhalaGrounds.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </ParallaxFrame>
            </ImageMaskReveal>
            <p className="mt-2.5 font-mono text-[11px] text-olive/65">
              {mediaAssets.shambhalaGrounds.caption}
            </p>
          </div>

          <div className="lg:col-span-5 lg:pl-4">
            <ImageMaskReveal delay={0.12}>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-olive/10">
                <Image
                  src={mediaAssets.groupExperience.src}
                  alt={mediaAssets.groupExperience.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </ImageMaskReveal>
            <p className="mt-2.5 font-mono text-[11px] text-olive/65">
              {mediaAssets.groupExperience.caption}
            </p>
          </div>
        </div>

        {/* 4 Brand Vibe Pillars (from Brand Sheet) */}
        <div className="mt-16 grid gap-px bg-olive/15 border border-olive/15 sm:grid-cols-2 lg:grid-cols-4">
          {brandPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="bg-ivory p-7 transition-colors hover:bg-sand-soft/25">
                <Icon className="h-6 w-6 text-orange" />
                <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-tight text-charcoal">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-olive/80">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
