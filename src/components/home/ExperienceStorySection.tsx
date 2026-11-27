"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { mediaAssets } from "@/config/media";
import { SplitTextReveal, usePrefersReducedMotion } from "@/components/motion/GsapEngine";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const chapters = [
  {
    step: "01",
    title: "Arrive & Gear Up",
    copy: "Leave Mumbai and Thane highway traffic behind. Check in surrounded by Palghar greenery, hear the safety briefing, and fit your protective gear.",
    image: mediaAssets.paintballArena,
  },
  {
    step: "02",
    title: "Play Across Four Zones",
    copy: "Move from Paintball team matches to Target Shooting, outdoor Archery, and overs against the Cricket Practice Machine.",
    image: mediaAssets.archeryRange,
  },
  {
    step: "03",
    title: "Break at the Garden",
    copy: "Cool off between rounds in our shaded Café and Garden seating area with cold drinks, snacks, and open lawn space.",
    image: mediaAssets.cafeGarden,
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
      className="relative overflow-hidden bg-olive py-20 text-ivory sm:py-28 lg:py-32"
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
          {chapters.map((chapter) => (
            <article
              key={chapter.step}
              data-story-card
              className="group flex flex-col border border-sand/20 bg-olive-deep/90"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={chapter.image.src}
                  alt={chapter.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-charcoal/85 px-3 py-1 font-mono text-xs font-bold text-orange">
                  STEP {chapter.step}
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-ivory sm:text-3xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                    {chapter.copy}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
