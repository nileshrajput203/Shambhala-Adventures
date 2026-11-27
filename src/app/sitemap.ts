import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { phase1Activities } from "@/config/activities";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domain;

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/adventures", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/experiences", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/cafe-garden", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/gallery", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/visit", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.95, changeFrequency: "monthly" as const },
    { path: "/faq", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/cancellation-policy", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const activityRoutes = phase1Activities.map((act) => ({
    url: `${baseUrl}/adventures/${act.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...activityRoutes,
  ];
}
