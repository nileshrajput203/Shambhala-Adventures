import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { phase1Activities } from "@/config/activities";

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/hero-adventure.jpg",
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  const canonical = `${siteConfig.domain}${path === "/" ? "" : path}`;

  return {
    title: {
      absolute: title,
    },
    description,
    keywords: [
      "Shambhala Adventures",
      "Adventure park in Palghar",
      "Adventure activities near Mumbai",
      "Paintball in Palghar",
      "Archery near Mumbai",
      "Outdoor activities near Mumbai",
      "Weekend adventure near Mumbai",
      "Group activities in Palghar",
      ...keywords,
    ],
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.brandName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${siteConfig.domain}${image}`,
          width: 1200,
          height: 630,
          alt: `${title} — ${siteConfig.brandName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteConfig.domain}${image}`],
    },
  };
}

export function buildLocalBusinessSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["TouristAttraction", "SportsActivityLocation", "LocalBusiness"],
    "@id": `${siteConfig.domain}/#destination`,
    name: siteConfig.brandName,
    description:
      "Shambhala Adventures is an outdoor adventure and recreational destination near Shambhala Farms, Palghar, Maharashtra, offering Paintball Arena, Target Shooting, Archery, Cricket Practice Machine, and a Café & Garden relaxation space.",
    url: siteConfig.domain,
    image: `${siteConfig.domain}/images/hero-adventure.jpg`,
    slogan: siteConfig.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.location.landmark,
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.state,
      addressCountry: "IN",
    },
    areaServed: siteConfig.location.regionServed.map((area) => ({
      "@type": "City",
      name: area,
    })),
    knowsAbout: [
      "Outdoor Paintball Arena",
      "Recreational Target Shooting",
      "Outdoor Archery",
      "Cricket Bowling Machine Practice",
      "Group & Corporate Outdoor Outings",
    ],
    amenityFeature: [
      ...phase1Activities.map((act) => ({
        "@type": "LocationFeatureSpecification",
        name: act.name,
        value: true,
      })),
      {
        "@type": "LocationFeatureSpecification",
        name: "Café and Outdoor Garden Seating",
        value: true,
      },
    ],
  };

  if (siteConfig.contact.phone) {
    schema.telephone = siteConfig.contact.phone;
  }
  if (siteConfig.contact.email) {
    schema.email = siteConfig.contact.email;
  }
  if (siteConfig.location.mapsUrl) {
    schema.hasMap = siteConfig.location.mapsUrl;
  }

  return schema;
}

export function buildFAQSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  crumbs: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: `${siteConfig.domain}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  };
}
