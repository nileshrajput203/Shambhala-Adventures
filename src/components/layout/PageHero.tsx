import React from "react";
import Link from "next/link";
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

export function PageHero({ title, breadcrumbs }: PageHeroProps) {
  return (
    <>
      <StructuredData data={buildBreadcrumbSchema(breadcrumbs)} />
      <div className="bg-charcoal pt-[60px] text-ivory sm:pt-[64px] xl:pt-[72px] border-b border-sand/15">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-1.5 px-5 py-3 sm:flex-row sm:items-center sm:gap-3 sm:px-8 sm:py-3.5 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] sm:text-xs">
            <Link
              href="/"
              className="text-sand/70 transition-colors hover:text-orange"
            >
              /
            </Link>
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              if (crumb.path === "/" && idx === 0) {
                return (
                  <React.Fragment key={crumb.path}>
                    <Link
                      href="/"
                      className="text-sand/70 transition-colors hover:text-orange"
                    >
                      {crumb.name}
                    </Link>
                  </React.Fragment>
                );
              }
              return (
                <React.Fragment key={crumb.path}>
                  <span aria-hidden="true" className="text-sand/35">
                    /
                  </span>
                  {isLast ? (
                    <span className="font-semibold text-orange" aria-current="page">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.path}
                      className="text-sand/70 transition-colors hover:text-orange"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          <h1 className="font-display text-lg font-extrabold uppercase tracking-wide text-ivory sm:text-xl">
            {title}
          </h1>
        </div>
      </div>
    </>
  );
}
