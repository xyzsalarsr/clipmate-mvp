"use client";

import { useEffect, useRef, useState } from "react";
import { CAL_LINK, CAL_URL } from "@/lib/config";

type CalFn = ((...args: unknown[]) => void) & {
  ns?: Record<string, CalFn>;
  q?: unknown[];
  loaded?: boolean;
};

/** Official Cal.com embed loader (queues calls until embed.js loads). */
function getCal(onError: () => void): CalFn {
  const w = window as unknown as { Cal?: CalFn };
  if (w.Cal) return w.Cal;
  const p = (a: CalFn, ar: unknown) => { (a.q = a.q || []).push(ar); };
  const cal: CalFn = function (...args: unknown[]) {
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q || [];
      const s = document.createElement("script");
      s.src = "https://app.cal.com/embed/embed.js";
      s.async = true;
      s.onerror = onError;
      document.head.appendChild(s);
      cal.loaded = true;
    }
    if (args[0] === "init") {
      const api: CalFn = function (...a: unknown[]) { p(api, a); };
      const namespace = args[1];
      api.q = api.q || [];
      if (typeof namespace === "string") {
        cal.ns![namespace] = cal.ns![namespace] || api;
        p(cal.ns![namespace], args);
        p(cal, ["initNamespace", namespace]);
      } else p(cal, args);
      return;
    }
    p(cal, args);
  } as CalFn;
  w.Cal = cal;
  return cal;
}

/**
 * Inline Cal.com booking calendar (cal.com/clipmate/30min).
 * Loads only when the section is about to scroll into view. If the embed
 * does not appear (blocked script, ad blocker, network), a plain booking
 * button is shown instead.
 */
export function CalEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "slow" | "ready" | "failed">("idle");

  // Start loading when the section gets close to the screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setState("loading");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState((s) => (s === "idle" ? "loading" : s));
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Runs once, when loading starts. Later state changes (slow, ready, failed) don't re-run it,
  // so the observer keeps watching and a late iframe still replaces the button.
  const started = state !== "idle";
  useEffect(() => {
    if (!started) return;
    const host = document.getElementById("cal-inline");
    if (!host) return;

    const fail = () => setState((s) => (s === "ready" ? s : "failed"));
    const Cal = getCal(fail);
    if (!host.querySelector("iframe, cal-inline")) {
      Cal("init", { origin: "https://app.cal.com" });
      Cal("inline", { elementOrSelector: "#cal-inline", calLink: CAL_LINK, config: { layout: "month_view", theme: "light" } });
      Cal("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: { light: { "cal-brand": "#2e7cf6" } },
      });
    }

    // Mark ready as soon as the iframe shows up; fall back if it never does.
    const mo = new MutationObserver(() => {
      if (host.querySelector("iframe")) setState("ready");
    });
    mo.observe(host, { childList: true, subtree: true });
    if (host.querySelector("iframe")) setState("ready");
    // After 5 seconds without a calendar, show a button. The embed can still finish loading.
    const timer = window.setTimeout(() => {
      if (!host.querySelector("iframe")) setState((s) => (s === "loading" ? "slow" : s));
    }, 5000);
    return () => {
      window.clearTimeout(timer);
      mo.disconnect();
    };
  }, [started]);

  return (
    <div ref={ref} className="cal-wrap" data-state={state}>
      <div id="cal-inline" hidden={state === "failed"} />
      {state !== "ready" && (
        <div className="cal-placeholder">
          {state === "failed" || state === "slow" ? (
            <>
              <p>{state === "failed" ? "The calendar could not load here." : "The calendar is taking a while."}</p>
              <a href={CAL_URL} target="_blank" rel="noopener" className="btn btn-primary">Open the calendar</a>
            </>
          ) : (
            <>
              <p>Loading the calendar…</p>
              <a href={CAL_URL} target="_blank" rel="noopener">Or open the booking page</a>
            </>
          )}
        </div>
      )}
    </div>
  );
}
