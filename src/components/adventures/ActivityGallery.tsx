"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { MediaAsset } from "@/config/media";
import { LightboxModal } from "@/components/ui/LightboxModal";

export function ActivityGallery({ items }: { items: MediaAsset[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <button
            key={`${item.id}-${idx}`}
            type="button"
            data-cursor="VIEW"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Inspect image: ${item.alt}`}
            className="group relative aspect-[4/3] w-full overflow-hidden border border-sand/20 bg-charcoal-card text-left cursor-pointer"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-ivory/30 bg-charcoal/75 text-ivory opacity-0 transition-opacity group-hover:opacity-100">
              <Expand className="h-4 w-4" />
            </div>
          </button>
        ))}
      </div>

      <LightboxModal
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(idx) => setActiveIndex(idx)}
      />
    </>
  );
}
