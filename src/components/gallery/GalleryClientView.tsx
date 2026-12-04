"use client";

import React, { useState } from "react";
import { Camera } from "lucide-react";
import { galleryCollection, type MediaAsset } from "@/config/media";
import { useComingSoonModal } from "@/components/ui/ComingSoonModalContext";

const filterOptions: { label: string; value: "all" | MediaAsset["category"] }[] = [
  { label: "All", value: "all" },
  { label: "Paintball", value: "paintball" },
  { label: "Target Shooting", value: "target-shooting" },
  { label: "Archery", value: "archery" },
  { label: "Cricket", value: "cricket" },
  { label: "Café & Garden", value: "cafe-garden" },
  { label: "Groups & Grounds", value: "groups" },
];

export function GalleryClientView() {
  const [filter, setFilter] = useState<string>("all");
  const { openComingSoon } = useComingSoonModal();

  const visibleItems =
    filter === "all"
      ? galleryCollection
      : filter === "groups"
        ? galleryCollection.filter(
            (i) => i.category === "groups" || i.category === "grounds"
          )
        : galleryCollection.filter((i) => i.category === filter);

  return (
    <div className="space-y-10">
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sand/15 pb-6">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery">
          {filterOptions.map((opt) => {
            const active = filter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(opt.value)}
                className={`border px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  active
                    ? "border-orange bg-orange text-charcoal font-bold"
                    : "border-sand/25 bg-charcoal text-ivory/80 hover:border-orange"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand/75">
          {visibleItems.length} {visibleItems.length === 1 ? "slot" : "slots"} · Coming Soon
        </span>
      </div>

      {/* Frosted Glass Blur Coming Soon Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((asset, idx) => (
          <button
            key={asset.id}
            type="button"
            onClick={() =>
              openComingSoon({
                activity: asset.category.replace("-", " "),
                source: `gallery_${asset.id}`,
              })
            }
            aria-label={`${asset.category.replace("-", " ")} — Coming Soon`}
            className="group relative aspect-[4/3] w-full overflow-hidden border border-ivory/15 bg-charcoal-card/70 text-left cursor-pointer transition-colors hover:border-orange/60"
          >
            {/* Ambient refracted colour blobs behind glass pane */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-10 ${
                idx % 2 === 0 ? "-left-10" : "-right-10"
              } h-44 w-44 rounded-full bg-orange/20 blur-3xl transition-transform duration-700 group-hover:scale-125`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-12 ${
                idx % 2 === 0 ? "-right-8" : "-left-8"
              } h-48 w-48 rounded-full bg-olive/60 blur-3xl`}
            />

            {/* Frosted glass blur layer */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-ivory/[0.06] bg-gradient-to-br from-ivory/[0.12] via-ivory/[0.03] to-transparent backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
            />

            {/* Top category tag */}
            <div className="relative z-10 flex h-full flex-col justify-between p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 border border-ivory/15 bg-charcoal/45 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-orange backdrop-blur-md">
                  {asset.category.replace("-", " ")}
                </span>
                <Camera className="h-4 w-4 text-sand/60 transition-colors group-hover:text-orange" />
              </div>

              {/* Centered Coming Soon label */}
              <div className="my-auto flex flex-col items-center text-center">
                <span className="border border-ivory/20 bg-ivory/10 px-5 py-2.5 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-ivory backdrop-blur-md transition-colors group-hover:border-orange/60 group-hover:text-orange sm:text-3xl">
                  Coming Soon
                </span>
                <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-sand/80">
                  Real On-Site Visuals Dropping Soon
                </span>
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/55">
                Tap to get notified
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
