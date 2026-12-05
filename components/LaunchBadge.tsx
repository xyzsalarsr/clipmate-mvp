"use client";

import { useEffect, useState } from "react";

/** Product Hunt launch: 2026-12-06 00:01 America/Los_Angeles (08:01 UTC). */
const PH_URL = "https://www.producthunt.com/posts/clipmate";
const LAUNCH_AT = Date.parse("2026-12-06T08:01:00Z");
const LIVE_FOR_MS = 24 * 60 * 60 * 1000; // the launch day

type Phase = "before" | "live" | "after";

function phaseAt(now: number): Phase {
  if (now < LAUNCH_AT) return "before";
  if (now < LAUNCH_AT + LIVE_FOR_MS) return "live";
  return "after";
}

/**
 * Hero badge that appears on its own at launch time, checked in the visitor's
 * browser, so no redeploy is needed. Add ?ph=live to the URL to preview it.
 */
export function LaunchBadge() {
  const [phase, setPhase] = useState<Phase>("before");

  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get("ph");
    if (forced === "live" || forced === "after") return setPhase(forced);
    const tick = () => setPhase(phaseAt(Date.now()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (phase === "before") return null;
  const live = phase === "live";
  return (
    <a className="ph-badge" href={PH_URL} target="_blank" rel="noopener">
      {live && <span className="ph-dot" aria-hidden="true" />}
      <span>{live ? "Live now on Product Hunt" : "We launched on Product Hunt"}</span>
      <span className="ph-arrow" aria-hidden="true">→</span>
    </a>
  );
}
