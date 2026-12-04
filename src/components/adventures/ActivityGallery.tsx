"use client";

import React from "react";
import { Camera } from "lucide-react";
import type { MediaAsset } from "@/config/media";
import { useComingSoonModal } from "@/components/ui/ComingSoonModalContext";

export function ActivityGallery({ items }: { items: MediaAsset[] }) {
  const { openComingSoon } = useComingSoonModal();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, idx) => (
        <button
          key={`${item.id}-${idx}`}
          type="button"
          onClick={() =>
            openComingSoon({
              activity: item.category.replace("-", " "),
              source: `activity_gallery_${item.id}`,
            })
          }
          aria-label={`${item.category.replace("-", " ")} photo coming soon`}
          className="group relative aspect-[4/3] w-full overflow-hidden border border-ivory/15 bg-charcoal-card/70 text-left cursor-pointer transition-colors hover:border-orange/60"
        >
          {/* Ambient refracted colour blobs behind glass pane */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-10 ${
              idx % 2 === 0 ? "-left-10" : "-right-10"
            } h-40 w-40 rounded-full bg-orange/20 blur-3xl transition-transform duration-700 group-hover:scale-125`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-12 ${
              idx % 2 === 0 ? "-right-8" : "-left-8"
            } h-44 w-44 rounded-full bg-olive/60 blur-3xl`}
          />

          {/* Frosted glass blur layer */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-ivory/[0.06] bg-gradient-to-br from-ivory/[0.12] via-ivory/[0.03] to-transparent backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 border border-ivory/15 bg-charcoal/45 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-orange backdrop-blur-md">
                {item.category.replace("-", " ")}
              </span>
              <Camera className="h-4 w-4 text-sand/60 transition-colors group-hover:text-orange" />
            </div>

            <div className="my-auto flex flex-col items-center text-center">
              <span className="border border-ivory/20 bg-ivory/10 px-5 py-2 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-ivory backdrop-blur-md transition-colors group-hover:border-orange/60 group-hover:text-orange">
                Coming Soon
              </span>
              <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-sand/80">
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
  );
}
