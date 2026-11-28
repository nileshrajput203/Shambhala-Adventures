"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Coffee, Compass, Crosshair } from "lucide-react";
import { SplitTextReveal, usePrefersReducedMotion } from "@/components/motion/GsapEngine";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const chapters = [
  {
    step: "01",
    title: "Arrive & Gear Up",
    copy: "Leave Mumbai and Thane highway traffic behind. Check in surrounded by Palghar greenery, hear the safety briefing, and fit your protective gear.",
    meta: "Safety Briefing · Gear Fit",
    icon: Compass,
  },
  {
    step: "02",
    title: "Play Across Four Zones",
    copy: "Move from Paintball team matches to Target Shooting, outdoor Archery, and overs against the Cricket Practice Machine.",
    meta: "4 Outdoor Zones · Staff Supervised",
    icon: Crosshair,
  },
  {
    step: "03",
    title: "Break at the Garden",
    copy: "Cool off between rounds in our shaded Café and Garden seating area with cold drinks, snacks, and open lawn space.",
    meta: "Shaded Lawn · Refreshments",
    icon: Coffee,
  },
];

export function ExperienceStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !trackRef.current) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const cards = trackRef.current?.querySelectorAll("[data-story-card]");
        if (!cards?.length) return;

        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.16,
            ease: "power3.out",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-olive py-20 text-ivory sm:py-28 lg:py-32 sh-topo-dark"
    >
      {/* Kinetic Marquee Banner */}
      <div
        aria-hidden="true"
        className="mb-14 overflow-hidden border-y border-sand/20 py-3.5"
      >
        <div className="animate-sh-marquee gap-10 whitespace-nowrap font-display text-2xl font-bold uppercase tracking-[0.14em] text-sand/85 sm:text-3xl">
          <span>MORE THAN A GAME · IT&apos;S AN ADVENTURE</span>
          <span className="text-orange">◆</span>
          <span>PAINTBALL · TARGET SHOOTING · ARCHERY · CRICKET</span>
          <span className="text-orange">◆</span>
          <span>PALGHAR · MAHARASHTRA</span>
          <span className="text-orange">◆</span>
          <span>MORE THAN A GAME · IT&apos;S AN ADVENTURE</span>
          <span className="text-orange">◆</span>
          <span>PAINTBALL · TARGET SHOOTING · ARCHERY · CRICKET</span>
          <span className="text-orange">◆</span>
          <span>PALGHAR · MAHARASHTRA</span>
          <span className="text-orange">◆</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange">
              How a Visit Flows
            </span>
            <SplitTextReveal
              text="Arrive, Play, and Unwind Outdoors."
              as="h2"
              className="mt-3 display-section font-extrabold text-ivory"
            />
          </div>
          <p className="lg:col-span-5 text-sm leading-relaxed text-ivory/80 sm:text-base">
            Every visit pairs active outdoor games with shaded garden seating, so groups can
            play at full tilt and take relaxed breaks between rounds.
          </p>
        </div>

        <div ref={trackRef} className="mt-14 grid gap-6 lg:grid-cols-3">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <article
                key={chapter.step}
                data-story-card
                className="flex flex-col justify-between border border-sand/20 bg-olive-deep/90 p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="border border-orange/40 bg-charcoal/60 px-3 py-1 font-mono text-xs font-bold text-orange">
                      STEP {chapter.step}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center border border-sand/20 bg-olive/60 text-orange">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl font-bold uppercase tracking-tight text-ivory sm:text-3xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                    {chapter.copy}
                  </p>
                </div>

                <div className="mt-8 border-t border-sand/15 pt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-sand/75">
                  {chapter.meta}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
