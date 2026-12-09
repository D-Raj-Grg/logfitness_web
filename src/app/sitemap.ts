import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 1,
    },
    // /balance and /review are noindex — keep them out of the sitemap so the
    // two signals don't contradict each other.
    {
      url: `${siteConfig.url}/app`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/privacy`,
      lastModified: new Date("2026-11-09"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteConfig.url}/support`,
      lastModified: new Date("2026-11-09"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
