/**
 * Real member reviews pulled from LOG's Google Business Profile.
 *
 * Only ever paste genuine review text here — quotes on this page are
 * attributed to real people, and inventing them would be misrepresenting the
 * gym to prospective members. Leaving the array empty is fine: the Reviews
 * section falls back to a "be the first to review" state.
 *
 * To add one: open the listing → Reviews → copy the text and the reviewer's
 * display name verbatim.
 */

export type Testimonial = {
  /** The review text, exactly as posted. */
  quote: string;
  /** Reviewer's display name as it appears on Google. */
  author: string;
  /** Star rating they left, 1–5. */
  rating: number;
  /** Optional short context, e.g. "Member since 2024". */
  context?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Best gym in Hetauda! 💪 Very friendly staff, polite behaviour, and a welcoming environment. Highly recommended! ❤️",
    author: "tarkeshwar raj",
    rating: 5,
  },
  {
    quote:
      "Awesome A+++ Friendly Staff Good behaviour. They maintained Hygiene and Good environment.",
    author: "Tarkeshwar Raj (Taru)",
    rating: 5,
  },
  {
    quote:
      "Best gym in town no doubt. Staff Ani trainer haru so good and friendly. So aesthetic",
    author: "Basu Dev Adhikari",
    rating: 5,
  },
  {
    quote: "good equipments and good service and management!",
    author: "Shirish Maharjan",
    rating: 5,
  },
  {
    quote:
      "Love the features of gym. Best aesthetic gym in town. Love the service and this gym have certified trainer.",
    author: "Subash Theeng",
    rating: 5,
  },
  {
    quote:
      "Best gym in hetauda, perfect place to stress out. Advance new equipment .",
    author: "Sandesh Rupakheti",
    rating: 5,
  },
  {
    quote: "Love the gym! Staff and trainer are so helpful and best service",
    author: "Rohan Chaudhary",
    rating: 5,
  },
];

/** The reviews the site actually renders. */
export const displayedTestimonials: Testimonial[] = testimonials;

/**
 * Headline numbers from the Google listing. Refresh these when the listing
 * moves — they are shown as reported by Google, not as our own claim, and are
 * deliberately kept out of the JSON-LD (Google ignores self-declared
 * aggregateRating for a business's own page, and it can trigger a penalty).
 */
export const googleRating: {
  score: number;
  count: number;
  checked: string;
} = {
  score: 5.0,
  count: 10,
  /** Last time the two numbers above were checked against the listing. */
  checked: "2026-12",
};

/**
 * Below this, the raw count is more discouraging than the score is
 * persuasive, so the card shows the rating alone. Never inflate the number:
 * it sits next to a link that opens the real listing.
 */
export const MIN_COUNT_TO_SHOW = 10;
