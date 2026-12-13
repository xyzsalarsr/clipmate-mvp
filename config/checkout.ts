// =============================================================
//  Gumroad checkout links, one per plan.
//
//  Defaults below are the live Gumroad products. Env vars override them
//  (.env.local or Vercel > Settings > Environment Variables).
//  Use the product page URL, e.g. https://salarrismantab.gumroad.com/l/<permalink>
//  Gumroad's overlay (gumroad.js) opens that product as a popup on our page.
//  Add ?wanted=true to skip the product page and go straight to payment.
//
//  Growth and Scale must be Gumroad *membership* products billed monthly.
//  If a value is set to a TODO placeholder, the plan button goes to the
//  booking call (#call) instead of a broken link.
// =============================================================

const TODO_PREFIX = "TODO_";

/** One-time $24.99 product. */
export const PILOT_URL = process.env.NEXT_PUBLIC_GUMROAD_PILOT_URL || "https://salarrismantab.gumroad.com/l/clipmate-pilot";
/** Gumroad membership, $390 per month. */
export const GROWTH_URL = process.env.NEXT_PUBLIC_GUMROAD_GROWTH_URL || "https://salarrismantab.gumroad.com/l/clipmate-growth-monthly";
/** Gumroad membership, $790 per month. */
export const SCALE_URL = process.env.NEXT_PUBLIC_GUMROAD_SCALE_URL || "https://salarrismantab.gumroad.com/l/clipmate-scale-monthly";

export const isPlaceholderUrl = (url: string) => url.startsWith(TODO_PREFIX);

/** Gumroad overlay script, loaded once on the landing page. */
export const GUMROAD_SCRIPT_URL = "https://gumroad.com/js/gumroad.js";
