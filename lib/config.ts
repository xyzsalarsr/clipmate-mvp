// =============================================================
//  Clipmate Studio: site-wide settings. Prices, checkout links, contact
//  email and policy wording all live here so they stay consistent.
// =============================================================

import { GROWTH_URL, PILOT_URL, SCALE_URL, isPlaceholderUrl } from "@/config/checkout";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://clipmate.studio").replace(/\/$/, "");
export const SITE_NAME = "Clipmate Studio";
export const COMPANY_NAME = "Clipmate Studio";

/** One contact email for the whole site. */
export const CONTACT_EMAIL = "hello@clipmate.studio";

/** Official YouTube channel. */
export const YOUTUBE_URL = "https://www.youtube.com/@clipmate.studio";
/** Intro video on the homepage. Facts match the public YouTube page. */
export const INTRO_VIDEO = {
  id: "X8tdgbuE58M",
  title: "Turn Your 1-Hour Podcast Into Clips People Watch",
  uploadDate: "2026-12-17T08:50:01-08:00",
  duration: "PT1M10S",
} as const;

// ---------- Copy used in several places ----------
export const HEADLINE = "Turn your podcast into clips that bring in leads.";
export const SUBHEADLINE =
  "Send us your episode. A real editor picks the moments your buyers care about and cuts them into shorts for YouTube, TikTok and Instagram.";
/** Homepage <title>: category keyword first, brand last. */
export const SITE_TITLE = "Podcast Clips That Bring in Leads | Clipmate Studio";

// ---------- Policies (use these strings, never retype them) ----------
export const REFUND_POLICY = "Not happy? Full refund within 7 days of delivery.";
export const DELIVERY_CLIPS = "First clips in 3 business days.";
export const DELIVERY_FULL_EPISODE = "Full episode edits in 5 business days.";
export const CANCEL_POLICY = "Monthly plans: cancel anytime, no contracts.";
export const FULL_EPISODE_EDIT =
  "Full episode edit (up to 60 min): filler and long pauses removed, audio cleanup, intro and outro, delivered as a 16:9 file.";
/** How the unlimited monthly plans work. */
export const UNLIMITED_POLICY =
  "Unlimited requests, one at a time: add as many as you like to your queue, and we start the next one as soon as the current one is delivered.";
/** What one request is. */
export const REQUEST_DEFINITION = "A request is one vertical short. On Scale, a full episode edit also counts as one request.";

// ---------- Prices (USD) ----------
export const PRICES = {
  pilot: 24.99,
  growth: 390, // TODO: confirm Growth monthly price
  scale: 790, // TODO: confirm Scale monthly price
} as const;

// ---------- Checkout links (set in config/checkout.ts via env vars) ----------
export const CHECKOUT_URLS = { pilot: PILOT_URL, growth: GROWTH_URL, scale: SCALE_URL } as const;
export { isPlaceholderUrl };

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
  /** One line used on the OG image. */
  short: string;
  checkout: string;
};

export const PLANS: Plan[] = [
  {
    id: "pilot",
    name: "Pilot",
    price: PRICES.pilot,
    billing: "one-time",
    pitch: "One clip from your episode. A low-risk way to try us.",
    short: "1 vertical short (9:16)",
    features: [
      "1 vertical short (9:16), ready for YouTube, TikTok and Instagram",
      "Captions and your branding",
      "2 revision rounds",
      "First clip in 3 business days",
    ],
    cta: `Try one clip · $${PRICES.pilot}`,
    checkout: CHECKOUT_URLS.pilot,
  },
  {
    id: "growth",
    name: "Growth",
    price: PRICES.growth,
    billing: "per month",
    pitch: "A steady flow of clips from every episode.",
    short: "Unlimited shorts, one at a time",
    features: [
      "Unlimited vertical shorts (9:16), ready for YouTube, TikTok and Instagram",
      "1 active request at a time: the next starts when the last is delivered",
      "Captions, b-roll and your branding",
      "2 revision rounds per short",
      "First clip in 3 business days",
      "Cancel anytime",
    ],
    cta: `Start Growth · $${PRICES.growth}/mo`,
    checkout: CHECKOUT_URLS.growth,
  },
  {
    id: "scale",
    name: "Scale",
    price: PRICES.scale,
    billing: "per month",
    pitch: "Your podcast, fully handled.",
    short: "Unlimited shorts + episode edits",
    features: [
      "Everything in Growth, plus:",
      "Unlimited full episode edits, in the same one-at-a-time queue",
      FULL_EPISODE_EDIT,
      "We post for you on YouTube Shorts, TikTok and Instagram Reels. LinkedIn on request.",
      "Monthly performance report",
    ],
    cta: `Start Scale · $${PRICES.scale}/mo`,
    popular: true,
    checkout: CHECKOUT_URLS.scale,
  },
];

export const LOWEST_PRICE = Math.min(...PLANS.map((p) => p.price));

/** Meta description: the verified facts a searcher compares on. */
export const SITE_DESCRIPTION =
  `A human editor turns your podcast episode into branded shorts for YouTube, TikTok and Instagram. ${DELIVERY_CLIPS} Start with one clip for $${LOWEST_PRICE}.`;

/** Page customers open after paying, to send their details and video. */
export const START_PATH = "/start";

// Same Cal.com event as before
export const CAL_LINK = "clipmate/30min";
export const CAL_URL = `https://cal.com/${CAL_LINK}`;

// Kept for older imports.
export const publicConfig = { contactEmail: CONTACT_EMAIL };
