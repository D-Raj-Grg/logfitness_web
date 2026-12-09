/**
 * Single source of truth for LOG's real-world contact details.
 * Update here and every section / footer / metadata reference follows.
 */

/**
 * Canonical site URL — used for metadata, sitemap, robots and JSON-LD.
 * Resolution order:
 *  1. NEXT_PUBLIC_SITE_URL (set this once a custom domain exists)
 *  2. The Vercel production domain (available at build time on Vercel)
 *  3. A local fallback
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteConfig = {
  name: "LOG — Lord of Gyms & Fitness",
  tagline: "Train hard. Wear it louder.",
  url: siteUrl,
  description:
    "Lord of Gyms & Fitness (LOG) — the premium gym at Kapur Complex, Hetauda, Nepal. Strength training, cardio, Zumba and dance classes under one roof, plus a retail bar of genuine protein and supplements.",

  // Contact — the gym mobile is the default number everywhere on the site,
  // and the WhatsApp line.
  phone: "9768608444",
  phoneE164: "+9779768608444",
  phoneHref: "tel:+9779768608444",
  phoneDisplay: "+977-9768608444",
  whatsappHref: "https://wa.me/9779768608444",

  // Landline — secondary number. Hetauda's STD code is 057, so the local
  // form is 057-591985.
  landline: {
    number: "057591985",
    e164: "+97757591985",
    href: "tel:+97757591985",
    display: "057-591985",
  },

  // Opening hours. Days use schema.org names; times are 24h local (NPT).
  hours: {
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "05:00",
    closes: "21:15",
    display: "Sun–Fri · 5:00 AM – 9:15 PM",
    closedDisplay: "Saturday closed",
  },

  address: {
    line: "Kapur Complex, 4th Floor, Hetauda",
    city: "Hetauda",
    region: "Bagmati Province",
    postalCode: "44107",
    country: "Nepal",
    // Directions to the LOG Fitness Google listing (same place as
    // google.placeId below), not a generic street search.
    mapsHref:
      "https://www.google.com/maps/dir/?api=1&destination=LOG+Fitness+-+Lord+of+Gyms+%26+Fitness%2C+Hetauda&destination_place_id=ChIJR3tEBsdJ6zkR-uCQ7lDT2v0",
  },

  // Google Business Profile — powers the "leave a review" flow.
  //
  // placeId identifies the listing "LOG Fitness - Lord of Gyms & Fitness,
  // Kapur Complex, Hetauda". If the listing is ever recreated, get the new ID
  // from https://developers.google.com/maps/documentation/places/web-service/place-id
  google: {
    placeId: "ChIJR3tEBsdJ6zkR-uCQ7lDT2v0",
    /** Short share link to the listing — used as the read-the-reviews link. */
    listingHref: "https://share.google/nLUzzPjw5Pvg4buCA",
  },

  // The member app's download page (the link in the gym's SMS invite). Fixed
  // to the public domain so its QR works even from a preview deploy.
  appPageUrl: "https://lordofgyms.com/app",

  // Social
  instagram: {
    username: "logfitnesshtd",
    handle: "@logfitnesshtd",
    href: "https://instagram.com/logfitnesshtd",
  },
  tiktok: {
    username: "logfitnesshtd",
    handle: "@logfitnesshtd",
    href: "https://www.tiktok.com/@logfitnesshtd",
  },
} as const;

/**
 * Deep link that opens Google's "write a review" dialog for LOG.
 *
 * With a Place ID this lands the member straight on the star picker; without
 * one it falls back to the listing, where they still reach reviews in a tap.
 */
export const writeReviewHref = siteConfig.google.placeId
  ? `https://search.google.com/local/writereview?placeid=${siteConfig.google.placeId}`
  : siteConfig.google.listingHref;

/** The listing's full review list — for reading them, not writing one. */
export const readReviewsHref = siteConfig.google.placeId
  ? `https://search.google.com/local/reviews?placeid=${siteConfig.google.placeId}`
  : siteConfig.google.listingHref;
