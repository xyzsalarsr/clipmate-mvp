export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://clipmate.studio").replace(/\/$/, "");
export const SITE_NAME = "Clipmate";
export const TAGLINE = "We make viral videos from your content.";
export const SITE_TITLE = "Clipmate | We make viral videos from your content";
export const SITE_DESCRIPTION =
  "Send us your podcast or long video. A real editor turns it into scroll-stopping shorts made to go viral. Founding prices from $49 for the first 20 customers, delivered in 3 business days, full refund if you don't love it.";

/** Founding prices apply to this many orders in total (all plans combined). */
export const TOTAL_SPOTS = 20;

export type PlanId = "starter" | "growth" | "pro";

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  regular: number;
  pitch: string;
  features: string[];
  cta: string;
  popular?: boolean;
  /** Direct Gumroad checkout (the page after "I want this"). */
  checkout: string;
};

const gumroadCheckout = (envValue: string | undefined, fallbackProductId: string) =>
  envValue || `https://gumroad.com/checkout?product=${fallbackProductId}&quantity=1`;

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 49,
    regular: 79,
    pitch: "Test us with one clip.",
    features: [
      "1 viral short (9:16, up to 60s)",
      "Hook-first edit of your best moment",
      "Animated captions and your branding",
      "1 round of revisions",
      "Delivered in 3 business days",
    ],
    cta: "Get 1 short",
    checkout: gumroadCheckout(process.env.NEXT_PUBLIC_GUMROAD_CHECKOUT_STARTER, "jcffdx"),
  },
  {
    id: "growth",
    name: "Growth",
    price: 99,
    regular: 249,
    pitch: "One video, three shots at going viral.",
    features: [
      "3 viral shorts from one video",
      "We pick the moments worth sharing",
      "Captions, b-roll, zooms and your brand",
      "1 round of revisions",
      "Delivered in 3 business days",
    ],
    cta: "Get 3 shorts",
    popular: true,
    checkout: gumroadCheckout(process.env.NEXT_PUBLIC_GUMROAD_CHECKOUT_GROWTH, "sjeteg"),
  },
  {
    id: "pro",
    name: "Pro",
    price: 499,
    regular: 999,
    pitch: "The full episode, the clips and the thumbnail.",
    features: [
      "Full podcast or long video edit (up to 60 min)",
      "5 viral shorts from the same video",
      "Custom thumbnail for your episode",
      "Audio cleanup, intro, outro and branding",
      "2 rounds of revisions",
      "Delivered in 5 business days",
    ],
    cta: "Go Pro",
    checkout: gumroadCheckout(process.env.NEXT_PUBLIC_GUMROAD_CHECKOUT_PRO, "wxthb"),
  },
];

export const LOWEST_PRICE = Math.min(...PLANS.map((p) => p.price));

export const publicConfig = {
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@clipmate.studio",
};

/** Page customers open after paying, to send their details and video. */
export const START_PATH = "/start";

// Same Cal.com event as clipmate.landix.design/schedule-call
export const CAL_LINK = "clipmate/30min";
export const CAL_URL = `https://cal.com/${CAL_LINK}`;
