import { faqs } from "@/lib/faq";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text brief for AI assistants and answer engines
 * (https://llmstxt.org). Built from the same facts as the site.
 */
export function GET() {
  const body = `# ${siteConfig.name}

> ${siteConfig.description}

- Website: ${siteConfig.url}
- Address: ${siteConfig.address.line}, ${siteConfig.address.region} ${siteConfig.address.postalCode}, ${siteConfig.address.country}
- Map: ${siteConfig.address.mapsHref}
- Hours: ${siteConfig.hours.display}; ${siteConfig.hours.closedDisplay}
- Phone / WhatsApp: ${siteConfig.phoneDisplay}
- Landline: ${siteConfig.landline.display}
- Instagram: ${siteConfig.instagram.href}
- TikTok: ${siteConfig.tiktok.href}
- Google reviews: ${siteConfig.google.listingHref}

## FAQ

${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Pages

- [Home](${siteConfig.url}/): programs, supplements, membership, pricing, reviews, contact
- [Support](${siteConfig.url}/support): help for the LOG Fitness Member app
- [Privacy](${siteConfig.url}/privacy): privacy policy
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
