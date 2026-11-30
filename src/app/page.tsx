import React from "react";
import { buildFAQSchema, buildPageMetadata } from "@/lib/seo";
import { allFaqs } from "@/config/faqs";
import { StructuredData } from "@/components/seo/StructuredData";
import { HeroSection } from "@/components/home/HeroSection";
import { MapTrailSection } from "@/components/home/MapTrailSection";
import { ExploreAdventuresSection } from "@/components/home/ExploreAdventuresSection";
import { PolaroidShowcaseSection } from "@/components/home/PolaroidShowcaseSection";
import { ExperienceStorySection } from "@/components/home/ExperienceStorySection";
import { AdventureReelsSection } from "@/components/home/AdventureReelsSection";
import { GroupsAndCafeSection } from "@/components/home/GroupsAndCafeSection";
import { FaqShowcaseSection } from "@/components/home/FaqShowcaseSection";
import { LocationAeoCtaSection } from "@/components/home/LocationAeoCtaSection";

export const metadata = buildPageMetadata({
  title: "Shambhala Adventures | Outdoor Adventure Park in Palghar near Mumbai",
  description:
    "Outdoor Paintball Arena, Target Shooting, Archery, Cricket Practice Machine & Café Garden near Shambhala Farms in Palghar, Maharashtra. Built for weekend outings from Palghar, Thane, and Mumbai.",
  path: "/",
});

export default function HomePage() {
  const topFaqs = allFaqs.slice(0, 5);

  return (
    <>
      <StructuredData data={buildFAQSchema(topFaqs)} />
      <HeroSection />
      <MapTrailSection />
      <ExploreAdventuresSection />
      <PolaroidShowcaseSection />
      <ExperienceStorySection />
      <AdventureReelsSection />
      <GroupsAndCafeSection />
      <FaqShowcaseSection />
      <LocationAeoCtaSection />
    </>
  );
}
