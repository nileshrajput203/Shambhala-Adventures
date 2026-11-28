"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Expand } from "lucide-react";
import { galleryCollection } from "@/config/media";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { SplitTextReveal } from "@/components/motion/GsapEngine";

export function GalleryAndReviewsSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const previewImages = galleryCollection.slice(0, 6);

  return (
    <>
      {/* SECTION 8: VISUAL GALLERY */}
      <section className="bg-charcoal py-20 text-ivory sm:py-28 lg:py-32 sh-tactical-grid">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange">
                Photo Gallery
              </span>
              <SplitTextReveal
                text="Inside The Grounds."
                as="h2"
                className="mt-3 display-section font-extrabold text-ivory"
              />
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 border border-sand/30 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ivory hover:border-orange hover:text-orange transition-colors"
            >
              Open Full Gallery
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Editorial Asymmetric Bento Grid */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {previewImages.map((img, idx) => {
              const spanClass =
                idx === 0
                  ? "lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[420px] xl:h-[460px]"
                  : idx === 1
                    ? "lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-[420px] xl:h-[460px]"
                    : idx === 2 || idx === 3
                      ? "lg:col-span-4 aspect-[4/3]"
                      : idx === 4
                        ? "sm:col-span-2 lg:col-span-4 aspect-[16/10] lg:aspect-[4/3]"
                        : "sm:col-span-2 lg:col-span-12 aspect-[16/9] lg:aspect-auto lg:h-[380px] xl:h-[420px]";

              return (
                <button
                  key={img.id}
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open gallery image: ${img.alt}`}
                  className={`group relative w-full overflow-hidden border border-sand/15 bg-charcoal-card text-left cursor-pointer ${spanClass}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw"
                    className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
                      idx === 5 ? "object-[center_28%]" : "object-center"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                  />
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-ivory/30 bg-charcoal/70 text-ivory opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange">
                      {img.category.replace("-", " ")}
                    </span>
                    <p className="mt-0.5 text-xs sm:text-sm font-medium text-ivory line-clamp-1">
                      {img.alt}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <LightboxModal
        items={previewImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
}
