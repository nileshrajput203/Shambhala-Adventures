"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Film,
  Play,
} from "lucide-react";
import { reelsCollection } from "@/config/media";
import { SplitTextReveal } from "@/components/motion/GsapEngine";

/** Compute signed cyclic offset in [-half, +half] for smooth centered wrap-around. */
function getCyclicOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function AdventureReelsSection() {
  const total = reelsCollection.length;
  const [navState, setNavState] = useState({ index: 2, prev: 2 });
  const pointerStartX = useRef<number | null>(null);

  const activeIndex = navState.index;

  const goTo = (nextIndex: number) => {
    setNavState((curr) => ({
      index: (nextIndex + total) % total,
      prev: curr.index,
    }));
  };

  const goPrev = () => goTo(activeIndex - 1);
  const goNext = () => goTo(activeIndex + 1);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      aria-label="Adventure Reels"
      className="overflow-hidden bg-ivory py-16 text-charcoal sm:py-24 lg:py-28 sh-topo-light"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange">
              <Film className="h-3.5 w-3.5" />
              Grounds In Motion
            </span>
            <SplitTextReveal
              text="Catch The Action Before You Visit."
              as="h2"
              className="mt-3 display-section font-extrabold text-charcoal"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            <Link
              href="/gallery"
              className="inline-flex h-11 items-center gap-2 border border-olive/25 bg-ivory px-5 text-xs font-bold uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-orange hover:bg-orange"
            >
              View Gallery
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous reel"
              className="inline-flex h-11 w-11 items-center justify-center border border-olive/25 bg-ivory text-charcoal transition-colors hover:border-orange hover:bg-orange hover:text-charcoal cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next reel"
              className="inline-flex h-11 w-11 items-center justify-center border border-olive/25 bg-ivory text-charcoal transition-colors hover:border-orange hover:bg-orange hover:text-charcoal cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal 9:16 Blank Grey Reel Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative mt-10 flex h-[430px] w-full items-center justify-center select-none touch-pan-y sm:mt-12 sm:h-[500px] lg:h-[550px]"
      >
        {reelsCollection.map((reel, index) => {
          const offset = getCyclicOffset(index, activeIndex, total);
          const prevOffset = getCyclicOffset(index, navState.prev, total);
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = absOffset <= 3;

          if (!isVisible) return null;

          const didWrap = Math.abs(offset - prevOffset) > 2;
          const scale = isCenter ? 1 : 0.91;
          const opacity = isCenter ? 1 : absOffset <= 2 ? 0.96 : 0.85;
          const zIndex = 30 - absOffset * 5;

          return (
            <div
              key={reel.id}
              style={{
                transform: `translateX(calc(${offset} * var(--reel-step, 308px))) scale(${scale})`,
                opacity,
                zIndex,
              }}
              className={`absolute [--reel-step:228px] sm:[--reel-step:272px] lg:[--reel-step:308px] ${
                didWrap
                  ? "transition-none"
                  : "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }`}
            >
              <article
                className={`group relative aspect-[9/16] w-[228px] overflow-hidden rounded-2xl sm:w-[270px] lg:w-[304px] ${
                  isCenter
                    ? "bg-[#CCCCC6] shadow-[0_24px_60px_-15px_rgba(11,11,11,0.28)] ring-1 ring-charcoal/15"
                    : "border border-charcoal/15 bg-[#D8D8D3] shadow-md"
                }`}
              >
                {/* Top row: activity tag + circular Shambhala badge */}
                <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal/80 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ivory">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                    {reel.tag}
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory font-display text-xs font-extrabold tracking-tight text-charcoal shadow-sm"
                  >
                    SA
                  </span>
                </div>

                {/* Center Reel Play Indicator */}
                {isCenter ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/15 bg-ivory/80 text-charcoal shadow-sm">
                      <Play className="h-4 w-4 fill-current translate-x-0.5" />
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Focus reel: ${reel.title}`}
                    className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 bg-ivory/75 text-charcoal opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Play className="h-4 w-4 fill-current translate-x-0.5" />
                    </span>
                  </button>
                )}

                {/* Bottom info & action */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-charcoal">
                  <p className="font-display text-xl font-bold uppercase leading-tight tracking-tight sm:text-2xl">
                    {reel.title}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-charcoal/75 line-clamp-2">
                    {reel.caption}
                  </p>

                  {isCenter && (
                    <div className="pointer-events-auto mt-3 flex items-center justify-between gap-2 pt-1">
                      <Link
                        href={reel.href}
                        className="inline-flex items-center gap-1 rounded-full bg-orange px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-orange-bright"
                      >
                        Explore
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>

                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next reel"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-charcoal/80 text-ivory transition-colors hover:bg-charcoal cursor-pointer"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            </div>
          );
        })}
      </div>

      {/* Reel Dots */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {reelsCollection.map((reel, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={reel.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`View ${reel.title}`}
              aria-current={active ? "true" : undefined}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                active ? "w-7 bg-orange" : "w-2 bg-olive/25 hover:bg-olive/50"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
