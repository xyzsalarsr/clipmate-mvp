"use client";

import { useEffect, useRef, useState } from "react";
import { CAL_LINK, CAL_URL } from "@/lib/config";

type CalFn = ((...args: unknown[]) => void) & {
  ns?: Record<string, CalFn>;
  q?: unknown[];
  loaded?: boolean;
};

/** Official Cal.com embed loader (queues calls until embed.js loads). */
function getCal(): CalFn {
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
 * Inline Cal.com booking calendar (same event as clipmate.landix.design/schedule-call).
 * The heavy Cal.com script only loads when the section is about to scroll into view.
 */
export function CalEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setVisible(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const el = document.getElementById("cal-inline");
    if (!el || el.querySelector("iframe, cal-inline")) return;
    const Cal = getCal();
    Cal("init", { origin: "https://app.cal.com" });
    Cal("inline", {
      elementOrSelector: "#cal-inline",
      calLink: CAL_LINK,
      config: { layout: "month_view", theme: "light" },
    });
    Cal("ui", {
      theme: "light",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: { light: { "cal-brand": "#2e7cf6" } },
    });
  }, [visible]);

  return (
    <div ref={ref} className="cal-wrap">
      <div id="cal-inline" />
      {!visible && (
        <a href={CAL_URL} target="_blank" rel="noopener" className="cal-placeholder">
          Loading the calendar… <span>or open it on Cal.com</span>
        </a>
      )}
    </div>
  );
}
