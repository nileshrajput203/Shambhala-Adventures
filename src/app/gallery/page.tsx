import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryClientView } from "@/components/gallery/GalleryClientView";

export const metadata = buildPageMetadata({
  title: "Visual Gallery | Shambhala Adventures Palghar",
  description:
    "Browse outdoor Paintball, Target Shooting, Archery, Cricket Practice, Café & Garden, and group outing moments at Shambhala Adventures in Palghar.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Photo Gallery"
        title="Inside Shambhala Adventures."
        description="Browse photos from Paintball Arena, Target Shooting, Archery, Cricket Practice Machine, Café & Garden, and our Palghar grounds."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]}
      />

      <section className="bg-charcoal py-16 text-ivory sm:py-24 sh-tactical-grid">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <GalleryClientView />
        </div>
      </section>
    </>
  );
}
