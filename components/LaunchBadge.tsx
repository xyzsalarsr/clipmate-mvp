"use client";

import { useEffect, useState } from "react";

/** Product Hunt launch: 2026-12-06 00:01 America/Los_Angeles (08:01 UTC). */
const PH_POST_ID = "1344851";
const PH_URL = "https://www.producthunt.com/posts/clipmate";
const PH_BADGE = `https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=${PH_POST_ID}&theme=light`;
const LAUNCH_AT = Date.parse("2026-12-06T08:01:00Z");

/**
 * The small pill above the hero headline. Before the launch it shows the
 * audience pill; from launch time on it is replaced by Product Hunt's official
 * badge. The time is checked in the visitor's browser, so no redeploy is needed.
 * Add ?ph=live to the URL to preview the badge.
 */
export function HeroPill() {
  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("ph") === "live") return setLaunched(true);
    const tick = () => setLaunched(Date.now() >= LAUNCH_AT);
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (launched) {
    return (
      <a className="ph-badge" href={PH_URL} target="_blank" rel="noopener">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PH_BADGE} alt="Clipmate on Product Hunt" width={250} height={54} />
      </a>
    );
  }

  return (
    <div className="pill">
      <span className="pill-tag">B2B</span>
      <span>For founders and B2B podcasts</span>
    </div>
  );
}
