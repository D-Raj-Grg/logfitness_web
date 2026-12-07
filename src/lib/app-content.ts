/**
 * The LOG Fitness member app's marketing feed — served at /app/content.json.
 *
 * Every fact comes from the same sources as the website (site.ts, pricing.ts,
 * reviews.ts, plus the program and shop copy below, which the website's
 * sections also render). English is taken from those sources; the Nepali for
 * each string lives in the maps in this file, keyed by the source id/text.
 *
 * A missing Nepali string makes `assertBilingual` throw, and the route calls it
 * during the static build — so the feed can never ship half-translated. When
 * you add a tier, plan length, program, product or fee, add its Nepali here.
 */

import {
  fees,
  membershipTiers,
  trainingPackages,
  trainingRequiresMembership,
  type Plan,
} from "@/lib/pricing";
import { displayedTestimonials } from "@/lib/reviews";
import { readReviewsHref, siteConfig } from "@/lib/site";

// ---------------------------------------------------------------------------
// Shared English copy (rendered by the website sections too)
// ---------------------------------------------------------------------------

export type ProgramId = "strength" | "cardio" | "zumba" | "dance";

/** "What we offer" — rendered by src/components/sections/programs.tsx. */
export const programs: { id: ProgramId; name: string; body: string }[] = [
  {
    id: "strength",
    name: "Strength",
    body: "Free weights, plate-loaded machines and power racks — a full floor built for real, functional strength, from first session to new PR.",
  },
  {
    id: "cardio",
    name: "Cardio",
    body: "Treadmills, bikes and a dedicated conditioning zone to build your engine, burn fat and keep the heart strong.",
  },
  {
    id: "zumba",
    name: "Zumba",
    body: "High-energy, Latin-inspired dance fitness. The most fun you'll have doing cardio — led by instructors who keep the room moving.",
  },
  {
    id: "dance",
    name: "Dance",
    body: "Choreographed sessions for every level. Learn, sweat and move — from beginner routines to full choreography.",
  },
];

/** The supplement bar — rendered by src/components/sections/shop.tsx. */
export const shopProducts: { name: string; detail: string }[] = [
  { name: "Whey Protein", detail: "Lean muscle · recovery" },
  { name: "Mass Gainer", detail: "Clean bulking calories" },
  { name: "Creatine", detail: "Strength · power output" },
  { name: "Pre-Workout", detail: "Energy · focus · pump" },
  { name: "BCAA / EAA", detail: "Recovery · endurance" },
  { name: "Shakers & Bottles", detail: "Carry the mark" },
  { name: "LOG Apparel", detail: "Wear it louder" },
];

/** App-only English with no website counterpart. */
const pricingFootnote = "All prices in NPR";

// ---------------------------------------------------------------------------
// Nepali
// ---------------------------------------------------------------------------

const ne = {
  gym: {
    name: "LOG — लर्ड अफ जिम्स एण्ड फिटनेस",
    tagline: "कडा मेहनत गर्नुहोस्। अझ बुलन्द अन्दाजमा लगाउनुहोस्।",
    address: "कपुर कम्प्लेक्स, चौथो तल्ला, हेटौँडा",
    hoursDisplay: "आइतबार–शुक्रबार · बिहान ५:०० – राति ९:१५",
    closedDisplay: "शनिबार बन्द",
  },

  /** Membership tiers and PT packages, keyed by id. */
  tiers: {
    gym: {
      name: "जिम",
      summary:
        "शरीर बनाउनुहोस्। बलियो बन्नुहोस्। आत्मविश्वास बढाउनुहोस्। स्ट्रेन्थ फ्लोरमा पूर्ण पहुँच।",
    },
    "gym-cardio": {
      name: "जिम + कार्डियो",
      summary:
        "मांसपेशी बनाउनुहोस्। क्यालोरी जलाउनुहोस्। फिट रहनुहोस्। स्ट्रेन्थ फ्लोरसँगै कार्डियो जोन पनि।",
    },
    dance: {
      name: "डान्स / जुम्बा",
      summary:
        "नाच्नुहोस्। पसिना बगाउनुहोस्। रमाइलो गर्नुहोस्। सामूहिक डान्स र जुम्बा कक्षा — नयाँ होस् वा अनुभवी, सबैलाई स्वागत छ।",
    },
    "dance-gym": {
      name: "जिम + डान्स + जुम्बा",
      summary:
        "दुवैको कम्बो। डान्स र जुम्बा कक्षासँगै स्ट्रेन्थ फ्लोरमा पूर्ण पहुँच।",
    },
    dedicated: {
      name: "डेडिकेटेड फिटनेस ट्रेनर",
      summary:
        "लक्ष्यसहित अभ्यास गर्न वन-अन-वन व्यक्तिगत कोचिङ — हरेक सेसन योजनाबद्ध।",
    },
    elite: {
      name: "एलिट मास्टर ट्रेनर",
      summary: "शरीरको पूर्ण रूपान्तरणका लागि उन्नत तालिम योजना र पोषण।",
    },
  } as Record<string, { name: string; summary: string }>,

  /** PT focus areas, keyed by the English text. */
  focus: {
    "Form guidance": "सही फर्मको मार्गदर्शन",
    "Sport prep": "खेलकुदको तयारी",
    "Structured workout plans": "व्यवस्थित वर्कआउट योजना",
    Hypertrophy: "हाइपरट्रफी (मांसपेशी वृद्धि)",
    Biomechanics: "बायोमेकानिक्स",
    "Posture correction": "पोस्चर सुधार",
    "Custom prep": "आफ्नै आवश्यकताअनुसारको तयारी",
    "Advanced nutrition coaching": "उन्नत पोषण परामर्श",
  } as Record<string, string>,

  /** Plan lengths, keyed by month count. */
  terms: {
    1: "१ महिना",
    3: "३ महिना",
    6: "६ महिना",
    12: "१२ महिना",
  } as Record<number, string>,

  trainingNote:
    "सबै पर्सनल ट्रेनिङ प्याकेजका लागि सक्रिय आधारभूत जिम सदस्यता आवश्यक छ।",

  /** One-off fees, keyed by the English label. */
  fees: {
    "Admission fee": { label: "भर्ना शुल्क", note: "सदस्य बन्दा एक पटक मात्र" },
    "Card fee": { label: "कार्ड शुल्क", note: "तपाईंको सदस्यता कार्ड" },
  } as Record<string, { label: string; note: string }>,

  pricingFootnote: "सबै मूल्य नेपाली रुपैयाँमा",

  programs: {
    strength: {
      name: "स्ट्रेन्थ",
      body: "फ्री वेट, प्लेट-लोडेड मेसिन र पावर र्‍याक — पहिलो सेसनदेखि नयाँ पर्सनल रेकर्डसम्म, वास्तविक र व्यावहारिक शक्तिका लागि बनाइएको पूरा फ्लोर।",
    },
    cardio: {
      name: "कार्डियो",
      body: "ट्रेडमिल, बाइक र छुट्टै कन्डिसनिङ जोन — स्ट्यामिना बढाउन, बोसो घटाउन र मुटु बलियो राख्न।",
    },
    zumba: {
      name: "जुम्बा",
      body: "ऊर्जाले भरिपूर्ण, ल्याटिन शैलीको डान्स फिटनेस। कार्डियो गर्ने सबैभन्दा रमाइलो तरिका — पूरै कक्षालाई जोसमा राख्ने प्रशिक्षकहरूको साथमा।",
    },
    dance: {
      name: "डान्स",
      body: "सबै तहका लागि कोरियोग्राफ गरिएका सेसन। सिक्नुहोस्, पसिना बगाउनुहोस् र नाच्नुहोस् — सुरुवाती रुटिनदेखि पूर्ण कोरियोग्राफीसम्म।",
    },
  } as Record<string, { name: string; body: string }>,

  /** Supplement bar, keyed by the English product name. */
  shop: {
    "Whey Protein": { name: "व्हे प्रोटिन", note: "लीन मांसपेशी · रिकभरी" },
    "Mass Gainer": { name: "मास गेनर", note: "तौल बढाउन स्वस्थ क्यालोरी" },
    Creatine: { name: "क्रिएटिन", note: "शक्ति · विस्फोटक क्षमता" },
    "Pre-Workout": { name: "प्रि-वर्कआउट", note: "ऊर्जा · एकाग्रता · पम्प" },
    "BCAA / EAA": { name: "BCAA / EAA", note: "रिकभरी · सहनशक्ति" },
    "Shakers & Bottles": {
      name: "शेकर र बोतल",
      note: "LOG को छाप सधैँ साथमा",
    },
    "LOG Apparel": { name: "LOG पोसाक", note: "अझ बुलन्द अन्दाजमा लगाउनुहोस्" },
  } as Record<string, { name: string; note: string }>,
};

// ---------------------------------------------------------------------------
// Feed shape
// ---------------------------------------------------------------------------

export type L = { en: string; ne: string };

export type FeedPlan = {
  months: number;
  term: L;
  total: number;
  original?: number;
  perMonth?: number;
  save?: L;
  best?: boolean;
};

export type FeedTier = {
  id: string;
  name: L;
  summary: L;
  focus?: L[];
  plans: FeedPlan[];
};

export type Feed = {
  schemaVersion: 1;
  generatedAt: string;
  gym: {
    name: L;
    tagline: L;
    phoneE164: string;
    phoneDisplay: string;
    whatsappHref: string;
    landlineE164: string;
    landlineDisplay: string;
    address: L;
    mapsHref: string;
    hours: {
      /** 0 = Sunday … 6 = Saturday. */
      days: number[];
      opens: string;
      closes: string;
      display: L;
      closedDisplay: L;
    };
    instagramHref: string;
    tiktokHref: string;
    reviewsHref: string;
    websiteHref: string;
  };
  pricing: {
    tiers: FeedTier[];
    training: FeedTier[];
    trainingNote: L;
    /** Amounts in whole rupees. */
    fees: { label: L; amount: number; note: L }[];
    footnote: L;
  };
  programs: { id: ProgramId; name: L; body: L }[];
  shop: { name: L; note: L }[];
  reviews: { quote: string; author: string; rating: number }[];
  images: string[];
};

// ---------------------------------------------------------------------------
// Builders
// ---------------------------------------------------------------------------

/** A bilingual pair. A missing Nepali value becomes "" and fails assertBilingual. */
const l = (en: string, neText: string | undefined): L => ({
  en,
  ne: neText ?? "",
});

const DEVANAGARI_DIGITS = "०१२३४५६७८९";
const toDevanagari = (s: string) =>
  s.replace(/[0-9]/g, (d) => DEVANAGARI_DIGITS[Number(d)]);

/** "3 Months" → 3 */
function monthsFromTerm(term: string): number {
  const m = /^(\d+)\s+Months?$/.exec(term.trim());
  if (!m) throw new Error(`Cannot parse plan term "${term}"`);
  return Number(m[1]);
}

/** "12% off" → "१२% छुट"; "Save ~15%" → "करिब १५% बचत" */
function saveNe(save: string): string | undefined {
  let m = /^(\d+)% off$/.exec(save);
  if (m) return `${toDevanagari(m[1])}% छुट`;
  m = /^Save ~(\d+)%$/.exec(save);
  if (m) return `करिब ${toDevanagari(m[1])}% बचत`;
  return undefined;
}

/** "Rs 500" → 500 */
function rupees(amount: string): number {
  const m = /^Rs\s*([\d,]+)$/.exec(amount.trim());
  if (!m) throw new Error(`Cannot parse fee amount "${amount}"`);
  return Number(m[1].replace(/,/g, ""));
}

const DAY_INDEX: Record<string, number> = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

/** "Sunday" → 0 … "Saturday" → 6; throws on anything else. */
function dayIndex(day: string): number {
  const i = DAY_INDEX[day];
  if (i === undefined) throw new Error(`Unknown day name "${day}"`);
  return i;
}

// Plan.note and MembershipTier.dailyPass are intentionally not exported to the app.
function plan(p: Plan): FeedPlan {
  const months = monthsFromTerm(p.term);
  const out: FeedPlan = {
    months,
    term: l(p.term, ne.terms[months]),
    total: p.total,
  };
  if (p.original !== undefined) out.original = p.original;
  if (p.perMonth !== undefined) out.perMonth = p.perMonth;
  if (p.save) out.save = l(p.save, saveNe(p.save));
  if (p.best) out.best = true;
  return out;
}

function tier(t: {
  id: string;
  name: string;
  summary: string;
  focus?: string[];
  plans: Plan[];
}): FeedTier {
  const out: FeedTier = {
    id: t.id,
    name: l(t.name, ne.tiers[t.id]?.name),
    summary: l(t.summary, ne.tiers[t.id]?.summary),
    plans: t.plans.map(plan),
  };
  if (t.focus) out.focus = t.focus.map((f) => l(f, ne.focus[f]));
  return out;
}

export function buildAppFeed(): Feed {
  return {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    gym: {
      name: l(siteConfig.name, ne.gym.name),
      tagline: l(siteConfig.tagline, ne.gym.tagline),
      phoneE164: siteConfig.phoneE164,
      phoneDisplay: siteConfig.phoneDisplay,
      whatsappHref: siteConfig.whatsappHref,
      landlineE164: siteConfig.landline.e164,
      landlineDisplay: siteConfig.landline.display,
      address: l(siteConfig.address.line, ne.gym.address),
      mapsHref: siteConfig.address.mapsHref,
      hours: {
        days: siteConfig.hours.days.map(dayIndex),
        opens: siteConfig.hours.opens,
        closes: siteConfig.hours.closes,
        display: l(siteConfig.hours.display, ne.gym.hoursDisplay),
        closedDisplay: l(siteConfig.hours.closedDisplay, ne.gym.closedDisplay),
      },
      instagramHref: siteConfig.instagram.href,
      tiktokHref: siteConfig.tiktok.href,
      reviewsHref: readReviewsHref,
      websiteHref: siteConfig.url,
    },
    pricing: {
      tiers: membershipTiers.map(tier),
      training: trainingPackages.map(tier),
      trainingNote: l(trainingRequiresMembership, ne.trainingNote),
      fees: fees.map((f) => ({
        label: l(f.label, ne.fees[f.label]?.label),
        amount: rupees(f.amount),
        note: l(f.note, ne.fees[f.label]?.note),
      })),
      footnote: l(pricingFootnote, ne.pricingFootnote),
    },
    programs: programs.map((p) => ({
      id: p.id,
      name: l(p.name, ne.programs[p.id]?.name),
      body: l(p.body, ne.programs[p.id]?.body),
    })),
    shop: shopProducts.map((s) => ({
      name: l(s.name, ne.shop[s.name]?.name),
      note: l(s.detail, ne.shop[s.name]?.note),
    })),
    reviews: displayedTestimonials.map(({ quote, author, rating }) => ({
      quote,
      author,
      rating,
    })),
    images: [],
  };
}

/** Brand/product tokens that are legitimately written the same in Nepali. */
const SAME_IN_BOTH = new Set(["BCAA / EAA"]);

/**
 * Walks the feed and throws on any `{ en, ne }` pair whose Nepali is missing,
 * blank, contains ASCII digits, or is just the English copied over.
 * Called by the route at build time, so a gap fails the deploy.
 */
export function assertBilingual(value: unknown, path = "$"): void {
  if (Array.isArray(value)) {
    value.forEach((v, i) => assertBilingual(v, `${path}[${i}]`));
    return;
  }
  if (value === null || typeof value !== "object") return;
  const obj = value as Record<string, unknown>;
  if (typeof obj.en === "string") {
    if (typeof obj.ne !== "string" || obj.ne.trim() === "") {
      throw new Error(`Missing Nepali at ${path}`);
    }
    if (/[0-9]/.test(obj.ne)) {
      throw new Error(`ASCII digits in Nepali at ${path} (use Devanagari)`);
    }
    if (obj.ne === obj.en && !SAME_IN_BOTH.has(obj.en)) {
      throw new Error(`Untranslated Nepali (same as English) at ${path}`);
    }
    return;
  }
  for (const [k, v] of Object.entries(obj)) {
    assertBilingual(v, `${path}.${k}`);
  }
}
