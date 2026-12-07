import { assertBilingual, buildAppFeed } from "@/lib/app-content";

export const dynamic = "force-static";

/**
 * /app/content.json — the bilingual (en/ne) marketing feed read by the
 * LOG Fitness member app's guest home. Built at deploy time from the same
 * sources as the site; a missing Nepali string fails the build.
 */
export function GET() {
  const feed = buildAppFeed();
  assertBilingual(feed);
  return Response.json(feed, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
    },
  });
}
