import Script from "next/script";
import { GUMROAD_SCRIPT_URL, isPlaceholderUrl } from "@/config/checkout";

/**
 * Plan checkout button. With gumroad.js loaded, the "gumroad-button" class makes
 * Gumroad open checkout as an overlay on this page. If the script is blocked or
 * fails, it stays a normal link and opens Gumroad in the same tab.
 * While the checkout URL is still a TODO placeholder, it goes to the booking call.
 */
export function PlanButton({ checkout, cta, popular }: { checkout: string; cta: string; popular?: boolean }) {
  const style = `btn ${popular ? "btn-primary" : "btn-ghost"}`;
  if (isPlaceholderUrl(checkout)) return <a href="#call" className={style}>{cta}</a>;
  return (
    <a href={checkout} className={`${style} gumroad-button`} data-gumroad-single-product="true">
      {cta}
    </a>
  );
}

/** Loads Gumroad's overlay script once, after the page is idle. */
export function GumroadScript() {
  return <Script src={GUMROAD_SCRIPT_URL} strategy="lazyOnload" />;
}
