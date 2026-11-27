import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      // Explicit GEO allowance for AI answer & search engines
      {
        userAgent: ["GPTBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Googlebot"],
        allow: "/",
      },
    ],
    sitemap: `${siteConfig.domain}/sitemap.xml`,
  };
}
