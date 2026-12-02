import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

/**
 * AI search and assistant crawlers, named explicitly so the welcome is
 * unambiguous: being readable by them is how LOG shows up when someone asks
 * ChatGPT, Claude, Perplexity, Gemini or Grok for "a gym in Hetauda".
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
