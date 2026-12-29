import type { MetadataRoute } from "next";
import { portfolio } from "@/src/content/portfolio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${portfolio.siteUrl}/sitemap.xml`,
  };
}
