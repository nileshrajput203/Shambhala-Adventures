"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Expand, MapPin, Phone, ShieldCheck } from "lucide-react";
import { galleryCollection } from "@/config/media";
import { getPhoneHref, getWhatsAppUrl, siteConfig } from "@/config/site";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { SplitTextReveal } from "@/components/motion/GsapEngine";

const whyChooseReasons = [
  {
    code: "01",
    title: "Four Activities in One Venue",
    detail:
      "Paintball, Target Shooting, Archery, and Cricket Practice in one place with no extra travel between stops.",
  },
  {
    code: "02",
    title: "Open-Air Palghar Grounds",
    detail:
      "Set outdoors near Sambala Farms in Palghar, surrounded by trees and fresh air.",
  },
  {
    code: "03",
    title: "For Squads, Families & Teams",
    detail:
      "Works just as well for college outings and corporate offsites as it does for couples and family day trips.",
  },
  {
    code: "04",
    title: "Supervised Play & Gear Included",
    detail:
      "Every round starts with a safety briefing and full protective equipment provided on-site.",
  },
  {
    code: "05",
    title: "Shaded Café & Garden Seating",
    detail:
      "Step straight out of active games into shaded outdoor tables for drinks, snacks, and downtime.",
  },
];

export function GalleryAndReviewsSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const previewImages = galleryCollection.slice(0, 6);
  const phoneHref = getPhoneHref();
  const whatsAppUrl = getWhatsAppUrl(
    "Hi Shambhala Adventures, I would like to check slot availability in Palghar."
  );

  return (
    <>
      {/* SECTION 8: VISUAL GALLERY */}
      <section className="bg-charcoal py-20 text-ivory sm:py-28 lg:py-32">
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
                  ? "lg:col-span-7 aspect-[16/10]"
                  : idx === 1
                    ? "lg:col-span-5 aspect-[16/10]"
                    : idx === 2 || idx === 3
                      ? "lg:col-span-4 aspect-[4/3]"
                      : idx === 4
                        ? "lg:col-span-4 aspect-[4/3]"
                        : "sm:col-span-2 lg:col-span-12 aspect-[21/8]";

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
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity"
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

      {/* SECTION 9: WHY VISIT + QUICK BOOKING CARD */}
      <section className="bg-olive-deep py-20 text-ivory sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Why Visit Shambhala */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange">
                  Why Shambhala
                </span>
                <h2 className="mt-3 display-section font-extrabold text-ivory">
                  Built Around Real Outdoor Play.
                </h2>
              </div>

              <div className="divide-y divide-sand/15 border-y border-sand/15">
                {whyChooseReasons.map((reason) => (
                  <div key={reason.code} className="flex gap-5 py-5">
                    <span className="font-mono text-xs font-bold text-orange pt-1">
                      {reason.code}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase text-ivory">
                        {reason.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ivory/75">
                        {reason.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Visit Summary Card */}
            <div className="lg:col-span-5 flex flex-col justify-between border border-sand/20 bg-charcoal p-7 sm:p-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-sand/15 pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sand">
                    Plan Your Day Out
                  </span>
                  <ShieldCheck className="h-4 w-4 text-orange" aria-hidden="true" />
                </div>

                <h3 className="font-display text-3xl font-extrabold uppercase text-ivory">
                  Ready When Your Squad Is.
                </h3>

                <p className="text-sm leading-relaxed text-ivory/75">
                  Message us with your group size, preferred date, and activities. We confirm
                  open slots, group rates, and directions straight away.
                </p>

                <div className="space-y-3 border-t border-sand/15 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                    <span className="text-ivory/85">{siteConfig.location.fullAddress}</span>
                  </div>
                  {phoneHref && siteConfig.contact.phone && (
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-orange" />
                      <a
                        href={phoneHref}
                        className="font-semibold text-ivory hover:text-orange transition-colors"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 space-y-3 border-t border-sand/15 pt-6">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 bg-orange py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-charcoal hover:bg-orange-bright transition-colors"
                >
                  Book Your Visit
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                {whatsAppUrl && (
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 border border-sand/30 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-ivory hover:border-orange hover:text-orange transition-colors"
                  >
                    Message on WhatsApp
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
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
