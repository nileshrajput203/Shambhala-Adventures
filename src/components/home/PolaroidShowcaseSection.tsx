"use client";

import React from "react";
import PolaroidLineCarousel, { type Slide } from "@/components/ui/polaroid-line-carousel";

const polaroidSlides: Slide[] = [
  {
    title: "Paintball Arena",
    caption: "Wooden bunkers, team tactics, and paint-splattered cover in Palghar.",
    palette: "dusk",
    seed: 14,
  },
  {
    title: "Target Shooting",
    caption: "Steady aim and supervised range focus under the trees.",
    palette: "alpine",
    seed: 8,
  },
  {
    title: "Open-Air Archery",
    caption: "Traditional recurve bows and straw targets in open sunlight.",
    palette: "dawn",
    seed: 3,
  },
  {
    title: "Cricket Practice Net",
    caption: "Automated bowling-machine overs built for clean timing.",
    palette: "mist",
    seed: 21,
  },
  {
    title: "Café & Garden",
    caption: "Shaded lawn tables and cold drinks between rounds.",
    palette: "dawn",
    seed: 34,
  },
  {
    title: "Palghar Grounds",
    caption: "Green open air near Shambhala Farms, away from city traffic.",
    palette: "alpine",
    seed: 55,
  },
];

export function PolaroidShowcaseSection() {
  return (
    <section aria-label="Shambhala Snapshot Line" className="bg-ivory">
      <PolaroidLineCarousel
        slides={polaroidSlides}
        height="clamp(520px, 76svh, 680px)"
        background="#F8F6EF"
        ink="#0B0B0B"
        string="#8a7f72"
        className="sh-topo-light"
        ariaLabel="Shambhala Adventures polaroid line carousel"
      />
    </section>
  );
}
