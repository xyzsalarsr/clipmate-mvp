import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LOWEST_PRICE, PLANS, TOTAL_SPOTS } from "@/lib/config";

export const alt = "Clipmate: we make viral videos from your content. Founding prices from $49.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0a1b33";
const MUTED = "#62748c";
const BLUE = "#2e7cf6";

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
              <div style={{ display: "flex", background: BLUE, color: "#fff", borderRadius: 999, padding: "4px 12px", fontSize: 20, fontWeight: 600 }}>From ${LOWEST_PRICE}</div>
              <div style={{ display: "flex", fontSize: 22, color: INK }}>Founding prices for the first {TOTAL_SPOTS} orders</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 70, fontWeight: 600, color: INK, letterSpacing: -3, lineHeight: 1.02 }}>
              <span style={{ whiteSpace: "nowrap" }}>We turn your content</span>
              <div style={{ display: "flex", gap: 18 }}>
                <span>into</span>
                <span style={{ color: BLUE }}>viral videos.</span>
              </div>
            </div>

            <div style={{ display: "flex", marginTop: 26, fontSize: 26, color: MUTED }}>
              Real human editors. Ready to post in 3 days.
            </div>
          </div>

          {/* right: glass card */}
          <div style={{ display: "flex", flexDirection: "column", width: 360, padding: 30, borderRadius: 28, background: "rgba(255,255,255,.82)", border: "2px solid #ffffff", boxShadow: "0 24px 60px rgba(31,95,214,.18)" }}>
            <div style={{ display: "flex", fontSize: 18, color: MUTED }}>Founding prices</div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 10 }}>
              {PLANS.map((p) => (
                <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "12px 0", borderBottom: "1px solid #e3ebf7" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: 24, fontWeight: 600, color: p.popular ? BLUE : INK }}>{p.name}</span>
                    <span style={{ fontSize: 15, color: MUTED }}>{p.features[0]}</span>
                  </div>
                  <span style={{ fontSize: 30, fontWeight: 600, color: INK, letterSpacing: -1 }}>${p.price}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", marginTop: 26, justifyContent: "center", padding: "16px 0", borderRadius: 14, background: BLUE, color: "#fff", fontSize: 22, fontWeight: 600 }}>
              See plans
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
