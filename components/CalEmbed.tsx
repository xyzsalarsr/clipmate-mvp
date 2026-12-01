"use client";

import { useEffect } from "react";
import { CAL_LINK } from "@/lib/config";

type CalFn = ((...args: unknown[]) => void) & {
  ns?: Record<string, CalFn>;
  q?: unknown[];
  loaded?: boolean;
};

/** Inline Cal.com booking calendar — same embed as clipmate.landix.design/schedule-call. */
export function CalEmbed() {
  useEffect(() => {
    const w = window as unknown as { Cal?: CalFn };

    // Official Cal.com embed loader (queues calls until embed.js loads).
    if (!w.Cal) {
      const A = "https://app.cal.com/embed/embed.js";
      const p = (a: CalFn, ar: unknown) => { (a.q = a.q || []).push(ar); };
      const cal: CalFn = function (...args: unknown[]) {
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          const s = document.createElement("script");
          s.src = A;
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
    }

    const el = document.getElementById("cal-inline");
    if (el && !el.hasChildNodes()) {
      w.Cal!("init", { origin: "https://app.cal.com" });
      w.Cal!("inline", {
        elementOrSelector: "#cal-inline",
        calLink: CAL_LINK,
        config: { layout: "month_view", theme: "light" },
      });
      w.Cal!("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: { light: { "cal-brand": "#2e7cf6" } },
      });
    }
  }, []);

  return <div id="cal-inline" style={{ width: "100%", minHeight: 560, overflow: "auto" }} />;
}
