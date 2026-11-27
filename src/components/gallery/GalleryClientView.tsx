"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { galleryCollection, type MediaAsset } from "@/config/media";
import { LightboxModal } from "@/components/ui/LightboxModal";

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
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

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
                onClick={() => {
                  setFilter(opt.value);
                  setLightboxIdx(null);
                }}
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

        <span className="font-mono text-[11px] text-sand/75">
          {visibleItems.length} {visibleItems.length === 1 ? "photo" : "photos"}
        </span>
      </div>

      {/* Gallery Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((asset, idx) => (
          <button
            key={asset.id}
            type="button"
            data-cursor="VIEW"
            onClick={() => setLightboxIdx(idx)}
            aria-label={`Open full screen: ${asset.alt}`}
            className="group relative aspect-[4/3] w-full overflow-hidden border border-sand/20 bg-charcoal-card text-left cursor-pointer"
          >
            <Image
              src={asset.src}
              alt={asset.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent opacity-70 group-hover:opacity-95 transition-opacity"
            />
            <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center border border-ivory/30 bg-charcoal/75 text-ivory opacity-0 transition-opacity group-hover:opacity-100">
              <Expand className="h-4 w-4" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange">
                {asset.category.replace("-", " ")}
              </span>
              <p className="mt-1 text-xs font-medium text-ivory line-clamp-2">
                {asset.alt}
              </p>
            </div>
          </button>
        ))}
      </div>

      <LightboxModal
        items={visibleItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(idx) => setLightboxIdx(idx)}
      />
    </div>
  );
}
