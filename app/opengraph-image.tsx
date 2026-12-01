import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { PRICE, TOTAL_SPOTS } from "@/lib/config";

export const alt = "Clipmate: real editors, scroll-stopping clips. $99 founding offer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0a1b33";
const MUTED = "#62748c";
const BLUE = "#2e7cf6";

function Check() {
  return (
    <div style={{ width: 26, height: 26, borderRadius: 13, background: "#e3edff", color: BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 600 }}>
      <svg width="16" height="16" viewBox="0 0 20 20" fill="#2e7cf6"><path d="M8.1 13.4 4.7 10l-1.1 1.1 4.5 4.5 9-9-1.1-1.1z" /></svg>
    </div>
  );
}

export default async function OgImage() {
  const svg = await readFile(join(process.cwd(), "public", "logo.svg"));
  const logo = `data:image/svg+xml;base64,${svg.toString("base64")}`;
  const font = (w: string) => readFile(join(process.cwd(), "assets", "fonts", `Geist-${w}.ttf`));
  const [regular, medium, semibold] = await Promise.all([font("Regular"), font("Medium"), font("SemiBold")]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden",
          background: "linear-gradient(160deg, #dfeaff 0%, #f3f7fe 55%, #ffe6d6 100%)",
          fontFamily: "Geist",
        }}
      >
        {/* soft blobs */}
        <div style={{ position: "absolute", top: -260, left: -200, width: 720, height: 720, borderRadius: 360, background: "radial-gradient(circle, rgba(140,186,255,.75) 0%, rgba(140,186,255,0) 70%)" }} />
        <div style={{ position: "absolute", bottom: -300, right: -160, width: 760, height: 760, borderRadius: 380, background: "radial-gradient(circle, rgba(255,200,170,.8) 0%, rgba(255,200,170,0) 70%)" }} />
        <div style={{ position: "absolute", top: 120, right: 260, width: 420, height: 420, borderRadius: 210, background: "radial-gradient(circle, rgba(120,170,255,.45) 0%, rgba(120,170,255,0) 70%)" }} />

        <div style={{ display: "flex", width: "100%", padding: "64px 72px", gap: 48, alignItems: "center" }}>
          {/* left */}
          <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} width={52} height={52} alt="" />
              <div style={{ display: "flex", fontSize: 36, fontWeight: 600, color: INK, letterSpacing: -1.5 }}>
                clipmate<span style={{ color: BLUE }}>.</span>
              </div>
            </div>

            <div style={{ display: "flex", marginTop: 40, alignSelf: "flex-start", alignItems: "center", gap: 10, background: "rgba(255,255,255,.85)", borderRadius: 999, padding: "8px 18px 8px 8px", boxShadow: "0 6px 20px rgba(31,95,214,.12)" }}>
              <div style={{ display: "flex", background: BLUE, color: "#fff", borderRadius: 999, padding: "4px 12px", fontSize: 20, fontWeight: 600 }}>${PRICE}</div>
              <div style={{ display: "flex", fontSize: 22, color: INK }}>Founding offer for the first {TOTAL_SPOTS} customers</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 70, fontWeight: 600, color: INK, letterSpacing: -3, lineHeight: 1.02 }}>
              <span>One recording.</span>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span style={{ whiteSpace: "nowrap" }}>Clips that</span>
                <div style={{ display: "flex", width: 66, height: 66, borderRadius: 16, background: "linear-gradient(135deg, #6ab0ff, #2e7cf6 55%, #1f5fd6)", color: "#fff", alignItems: "center", justifyContent: "center", fontSize: 44, transform: "rotate(-6deg)", boxShadow: "0 12px 26px rgba(46,124,246,.4)" }}>
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
                </div>
                <span style={{ color: BLUE }}>perform.</span>
              </div>
            </div>

            <div style={{ display: "flex", marginTop: 26, fontSize: 26, color: MUTED }}>
              Real human editors. Delivered in 3 business days.
            </div>
          </div>

          {/* right: glass card */}
          <div style={{ display: "flex", flexDirection: "column", width: 320, padding: 30, borderRadius: 28, background: "rgba(255,255,255,.82)", border: "2px solid #ffffff", boxShadow: "0 24px 60px rgba(31,95,214,.18)" }}>
            <div style={{ display: "flex", fontSize: 18, color: MUTED }}>1 podcast or 2 premium shorts</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 6 }}>
              <span style={{ fontSize: 84, fontWeight: 600, color: INK, letterSpacing: -4 }}>${PRICE}</span>
              <span style={{ fontSize: 24, color: MUTED, textDecoration: "line-through" }}>$299</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
              {["Real human editor", "Captions + branding", "Full refund guarantee"].map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 21, color: INK }}>
                  <Check />
                  <span>{t}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", marginTop: 26, justifyContent: "center", padding: "16px 0", borderRadius: 14, background: "linear-gradient(135deg, #6ab0ff, #2e7cf6 55%, #1f5fd6)", color: "#fff", fontSize: 22, fontWeight: 600 }}>
              Claim my spot
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: medium, weight: 500, style: "normal" },
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
      ],
    }
  );
}
