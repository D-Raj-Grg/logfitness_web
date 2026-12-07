import { siteConfig } from "@/lib/site";
import {
  fees,
  formatPrice,
  membershipTiers,
  trainingPackages,
  trainingRequiresMembership,
} from "@/lib/pricing";

/**
 * Plain-language answers to the questions people actually ask about a gym.
 * Rendered on the home page AND emitted as FAQPage JSON-LD + /llms.txt, so
 * search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini,
 * Grok) can quote LOG's own facts. Every answer is built from site.ts /
 * pricing.ts — update those, not this file.
 */
export type Faq = { q: string; a: string };

const monthly = (id: string) =>
  membershipTiers.find((t) => t.id === id)?.plans[0]?.total ?? 0;
const annual = (id: string) =>
  membershipTiers.find((t) => t.id === id)?.plans.at(-1)?.total ?? 0;

export const faqs: Faq[] = [
  {
    q: "Where is LOG gym in Hetauda?",
    a: `Lord of Gyms & Fitness (LOG) is at ${siteConfig.address.line}, ${siteConfig.address.region}, ${siteConfig.address.country}.`,
  },
  {
    q: "What are LOG Fitness opening hours?",
    a: `${siteConfig.hours.display}. ${siteConfig.hours.closedDisplay}.`,
  },
  {
    q: "How much is a gym membership at LOG Hetauda?",
    a: `Gym only is ${formatPrice(monthly("gym"))} a month and Gym + Cardio is ${formatPrice(monthly("gym-cardio"))} a month. Dance / Zumba is ${formatPrice(monthly("dance"))} a month, and the Gym + Dance + Zumba combo is ${formatPrice(monthly("dance-gym"))} a month. Longer plans cost less per month — up to 30% off on 12 months (${formatPrice(annual("gym"))} for Gym, ${formatPrice(annual("gym-cardio"))} for Gym + Cardio). New members pay a one-time ${fees.map((f) => `${f.label.toLowerCase()} of ${f.amount}`).join(" and ")}.`,
  },
  {
    q: "What can I train at LOG?",
    a: "Strength training with free weights, plate-loaded machines and power racks; a cardio zone with treadmills and bikes; and group Zumba and dance classes — all under one roof.",
  },
  {
    q: "Does LOG have personal trainers?",
    a: `Yes. ${trainingPackages.map((p) => `${p.name} from ${formatPrice(p.plans[0].total)} a month`).join("; ")}. ${trainingRequiresMembership}`,
  },
  {
    q: "Can I buy protein and supplements at LOG?",
    a: "Yes. Genuine whey protein, mass gainers, creatine and pre-workout are sold at reception, along with LOG shakers and apparel.",
  },
  {
    q: "How do I contact LOG Fitness?",
    a: `Call or WhatsApp ${siteConfig.phoneDisplay}, or call the landline ${siteConfig.landline.display}. Instagram and TikTok: ${siteConfig.instagram.handle}.`,
  },
];
