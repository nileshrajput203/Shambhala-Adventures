import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SplitTextReveal } from "@/components/motion/GsapEngine";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildBreadcrumbSchema } from "@/lib/seo";
import type { MediaAsset } from "@/config/media";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: { name: string; path: string }[];
  image?: MediaAsset;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-charcoal pt-32 pb-16 text-ivory sm:pt-40 sm:pb-24">
      <StructuredData data={buildBreadcrumbSchema(breadcrumbs)} />

      {image ? (
        <div className="absolute inset-0 z-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/75 to-charcoal/60"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 sh-noise" />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-olive-deep/40 sh-topo-dark"
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-sand/80">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.path} className="inline-flex items-center gap-2">
                  {idx > 0 && <ChevronRight className="h-3 w-3 text-sand/50" />}
                  {isLast ? (
                    <span className="text-orange" aria-current="page">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link href={crumb.path} className="hover:text-ivory transition-colors">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-orange">
          {eyebrow}
        </span>

        <SplitTextReveal
          text={title}
          as="h1"
          triggerOnScroll={false}
          className="mt-3 max-w-5xl display-hero font-extrabold text-ivory"
        />

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
          {description}
        </p>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
