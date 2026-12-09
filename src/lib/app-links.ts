/**
 * Download links for the LOG Fitness member app, read live from the gym
 * software so the front desk can change them (new APK, new store link) in
 * Settings without a site redeploy.
 *
 * Source: the Supabase RPC `public_app_links(p_org_slug)` — anon-callable,
 * returns only `{ gym_name, ios_url, android_url }`. Called server-side only
 * (plain `fetch`, no Supabase client dependency), cached for 60 s.
 *
 * Env (server-only):
 *   SUPABASE_URL      — project URL, e.g. https://<ref>.supabase.co. Optional:
 *                       falls back to the origin of NEXT_PUBLIC_BALANCE_API.
 *   SUPABASE_ANON_KEY — the project's publishable (anon) key.
 *   APP_LINKS_ORG_SLUG — optional; defaults to LOG's org slug.
 */

const DEFAULT_ORG_SLUG = "lord-of-gyms-fitness-b1b886";

export interface AppLinks {
  gymName: string | null;
  iosUrl: string | null;
  androidUrl: string | null;
}

function supabaseUrl(): string | null {
  const direct = process.env.SUPABASE_URL;
  if (direct) return direct.replace(/\/+$/, "");
  const balance = process.env.NEXT_PUBLIC_BALANCE_API;
  if (!balance) return null;
  try {
    return new URL(balance).origin;
  } catch {
    return null;
  }
}

/** Only well-formed https links make it onto a button. */
function httpsUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/**
 * The gym's app links, or null when they cannot be read (not configured,
 * network error, RPC missing, unknown org). Never throws: the page falls back
 * to "ask at reception" plus the phone number.
 */
export async function fetchAppLinks(): Promise<AppLinks | null> {
  const base = supabaseUrl();
  const key = process.env.SUPABASE_ANON_KEY;
  const org = process.env.APP_LINKS_ORG_SLUG || DEFAULT_ORG_SLUG;
  if (!base || !key) {
    console.error(
      "App links: set SUPABASE_URL (or NEXT_PUBLIC_BALANCE_API) and SUPABASE_ANON_KEY."
    );
    return null;
  }

  try {
    const res = await fetch(`${base}/rest/v1/rpc/public_app_links`, {
      method: "POST",
      headers: {
        apikey: key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_org_slug: org }),
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      console.error(`App links: public_app_links failed (${res.status}).`);
      return null;
    }
    const body: unknown = await res.json();
    if (typeof body !== "object" || body === null) return null;
    const data = body as Record<string, unknown>;
    return {
      gymName:
        typeof data.gym_name === "string" && data.gym_name.trim()
          ? data.gym_name.trim()
          : null,
      iosUrl: httpsUrl(data.ios_url),
      androidUrl: httpsUrl(data.android_url),
    };
  } catch {
    console.error("App links: could not reach the server.");
    return null;
  }
}

export type Platform = "ios" | "android" | "other";

/**
 * Phone type from the User-Agent. iPadOS 13+ reports itself as a Mac, so those
 * iPads land on "other" and get both buttons plus the QR — still fine.
 */
export function detectPlatform(userAgent: string | null): Platform {
  const ua = userAgent ?? "";
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  return "other";
}
