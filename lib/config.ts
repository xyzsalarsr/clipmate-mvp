// =============================================================
//  Clipmate: site-wide settings. Prices, checkout links, contact
//  email and policy wording all live here so they stay consistent.
// =============================================================

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://clipmate.studio").replace(/\/$/, "");
export const SITE_NAME = "Clipmate";
export const COMPANY_NAME = "Clipmate";

/** One contact email for the whole site. */
export const CONTACT_EMAIL = "hello@clipmate.studio";

// ---------- Copy used in several places ----------
export const HEADLINE = "Turn your podcast into clips that bring in leads.";
export const SUBHEADLINE =
  "Send us your episode. A real editor picks the moments your buyers care about and cuts them into shorts for LinkedIn, YouTube and X.";
export const SITE_TITLE = HEADLINE; // <title>, og:title and twitter:title
export const SITE_DESCRIPTION = SUBHEADLINE;

// ---------- Policies (use these strings, never retype them) ----------
export const REFUND_POLICY = "Not happy? Full refund within 7 days of delivery.";
export const DELIVERY_CLIPS = "First clips in 3 business days.";
export const DELIVERY_FULL_EPISODE = "Full episode edits in 5 business days.";
export const CANCEL_POLICY = "Monthly plans: cancel anytime, no contracts.";

// ---------- Prices (USD) ----------
export const PRICES = {
  pilot: 49,
  growth: 390, // TODO: confirm Growth monthly price
  scale: 790, // TODO: confirm Scale monthly price
} as const;

// ---------- Checkout links ----------
// TODO: paste the Gumroad checkout URL for each plan, e.g.
//   https://gumroad.com/checkout?product=<id>&quantity=1
// Growth and Scale need Gumroad *membership* products (monthly billing).
// While a value still starts with "TODO", the button sends people to the booking call instead.
export const CHECKOUT_URLS = {
  pilot: process.env.NEXT_PUBLIC_CHECKOUT_PILOT || "TODO_CHECKOUT_PILOT",
  growth: process.env.NEXT_PUBLIC_CHECKOUT_GROWTH || "TODO_CHECKOUT_GROWTH",
  scale: process.env.NEXT_PUBLIC_CHECKOUT_SCALE || "TODO_CHECKOUT_SCALE",
} as const;

export const isPlaceholderUrl = (url: string) => url.startsWith("TODO");

export type PlanId = keyof typeof PRICES;

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  billing: "one-time" | "per month";
  pitch: string;
  features: string[];
  cta: string;
  popular?: boolean;
  checkout: string;
};

export const PLANS: Plan[] = [
  {
    id: "pilot",
    name: "Pilot",
    price: PRICES.pilot,
    billing: "one-time",
    pitch: "One clip from your episode. A low-risk way to try us.",
    features: [
      "1 short from your episode (9:16)",
      "Captions and your branding",
      "1 revision round",
      "First clip in 3 business days",
    ],
    cta: "Try one clip",
    checkout: CHECKOUT_URLS.pilot,
  },
  {
    id: "growth",
    name: "Growth",
    price: PRICES.growth,
    billing: "per month",
    pitch: "A steady flow of clips from every episode.",
    features: [
      "8 shorts per month",
      "Captions, b-roll and your branding",
      "1 revision round per short",
      "First clips in 3 business days",
      "Cancel anytime",
    ],
    cta: "Start Growth",
    checkout: CHECKOUT_URLS.growth,
  },
  {
    id: "scale",
    name: "Scale",
    price: PRICES.scale,
    billing: "per month",
    pitch: "Your podcast, fully handled.",
    features: [
      "16 shorts per month",
      "Full episode edit (in 5 business days)",
      "Posting to LinkedIn, YouTube Shorts and X",
      "Monthly performance report",
      "1 revision round per short",
      "Cancel anytime",
    ],
    cta: "Start Scale",
    popular: true,
    checkout: CHECKOUT_URLS.scale,
  },
];

export const LOWEST_PRICE = Math.min(...PLANS.map((p) => p.price));

/** Page customers open after paying, to send their details and video. */
export const START_PATH = "/start";

// Same Cal.com event as before
export const CAL_LINK = "clipmate/30min";
export const CAL_URL = `https://cal.com/${CAL_LINK}`;

// Kept for older imports.
export const publicConfig = { contactEmail: CONTACT_EMAIL };
