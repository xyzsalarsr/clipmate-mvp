export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "Clipmate";
export const SITE_TITLE = "Clipmate — Real editors, scroll-stopping clips. $99 founding offer";
export const SITE_DESCRIPTION =
  "A real human editor turns your podcast or video into a publish-ready episode or two premium shorts in 3 business days. $99 once, only for the first 20 customers. Full refund if you don't love it.";

export const TOTAL_SPOTS = 20;
export const PRICE = 99;

export type PackageId = "podcast" | "shorts";

export const PACKAGES: Record<PackageId, string> = {
  podcast: "1 podcast episode",
  shorts: "2 premium shorts",
};

export const publicConfig = {
  gumroad: {
    podcast: process.env.NEXT_PUBLIC_GUMROAD_PODCAST_URL || "https://YOURNAME.gumroad.com/l/clipmate-founding",
    shorts: process.env.NEXT_PUBLIC_GUMROAD_SHORTS_URL || "https://YOURNAME.gumroad.com/l/clipmate-founding",
  } satisfies Record<PackageId, string>,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@clipmate.example",
};

// Same Cal.com event as clipmate.landix.design/schedule-call
export const CAL_LINK = "clipmate/30min";
export const CAL_URL = `https://cal.com/${CAL_LINK}`;
