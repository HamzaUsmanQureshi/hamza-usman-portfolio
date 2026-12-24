import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Update this date when the page content changes.
const lastModified = "2026-12-24";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
