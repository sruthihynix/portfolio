import type { MetadataRoute } from "next";
import { portfolio } from "@/src/content/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: portfolio.siteUrl,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
