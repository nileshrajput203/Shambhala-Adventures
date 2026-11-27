"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { heroVideoConfig } from "@/config/media";
import { ShambhalaLogo } from "@/components/brand/ShambhalaLogo";
import { usePrefersReducedMotion } from "@/components/motion/GsapEngine";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        videoWrapRef.current,
        { scale: 1.06, opacity: 0.75 },
        { scale: 1, opacity: 1, duration: 1.05, ease: "power2.out" }
      ).fromTo(
        logoWrapRef.current,
        { scale: 0.92, opacity: 0, y: 12 },
        { scale: 1, opacity: 1, y: 0, duration: 0.85 },
        "-=0.7"
      );

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(videoWrapRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={heroRef}
      aria-label="Shambhala Adventures Hero"
      className="relative flex h-[100svh] min-h-[560px] items-center justify-center overflow-hidden bg-charcoal"
    >
      {/* Screen-reader / SEO H1 with zero visible overlay text */}
      <h1 className="sr-only">
        Shambhala Adventures — Outdoor Adventure Park in Palghar near Mumbai
      </h1>

      {/* Full-bleed Hero Video */}
      <div
        ref={videoWrapRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={heroVideoConfig.poster}
          className="h-full w-full object-cover object-center"
        >
          <source src={heroVideoConfig.src} type="video/webm" />
        </video>

        {/* Subtle cinematic scrim so the centered logo reads crisply */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-charcoal/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(11,11,11,0.52)_0%,rgba(11,11,11,0.22)_55%,rgba(11,11,11,0.45)_100%)]"
        />
      </div>

      {/* Centered Shambhala Adventures Logo Only */}
      <div
        ref={logoWrapRef}
        className="relative z-10 flex items-center justify-center px-6"
      >
        <ShambhalaLogo
          variant="ivory"
          className="h-16 w-auto sm:h-24 md:h-28 lg:h-32 drop-shadow-[0_10px_32px_rgba(0,0,0,0.7)]"
        />
      </div>
    </section>
  );
}
