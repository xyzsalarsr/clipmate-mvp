/* Small decorative illustrations (pure CSS, no images). They never pretend to be
   real client files, dashboards or receipts. */
import { PLANS } from "@/lib/config";

export function HeroBackground() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <span className="blob b1" />
      <span className="blob b2" />
      <span className="blob b3" />
      <span className="blob b4" />
    </div>
  );
}

export function Waveform() {
  const bars = [18, 34, 52, 28, 64, 40, 70, 30, 56, 22, 46, 66, 36, 58, 26, 48, 38, 62, 24, 44];
  return (
    <div className="wave" aria-hidden="true">
      {bars.map((h, i) => (
        <i key={i} style={{ height: h, animationDelay: `${(i % 7) * -0.18}s` }} />
      ))}
    </div>
  );
}

export function Phones() {
  return (
    <div className="phones" aria-hidden="true">
      <div className="phone">
        <div className="screen">
          <div className="cap">Most churn starts at <b>onboarding.</b></div>
          <div className="bar" />
        </div>
      </div>
      <div className="phone alt">
        <div className="screen">
          <div className="cap">Price on <b>value,</b> not cost.</div>
          <div className="bar" />
        </div>
      </div>
    </div>
  );
}

export function LinkedInPost() {
  return (
    <div className="li-post" aria-hidden="true">
      <div className="li-head"><span className="li-avatar" /><span><b /><i /></span></div>
      <div className="li-line" />
      <div className="li-line short" />
      <div className="li-video"><span className="li-play" /></div>
    </div>
  );
}

export function EditorTimeline() {
  return (
    <div className="timeline" aria-hidden="true">
      <div className="track"><span className="c1" style={{ left: "4%", width: "30%" }} /><span className="c1" style={{ left: "38%", width: "22%" }} /><span className="c1" style={{ left: "64%", width: "30%" }} /></div>
      <div className="track"><span className="c2" style={{ left: "10%", width: "18%" }} /><span className="c2" style={{ left: "52%", width: "26%" }} /></div>
      <div className="track"><span className="c3" style={{ left: "4%", width: "90%" }} /></div>
      <div className="playhead" />
    </div>
  );
}

export function DeliveryRing() {
  return (
    <div className="ring" aria-hidden="true">
      <div>
        <span>
          <b>3</b>
          <small>business days</small>
        </span>
      </div>
    </div>
  );
}

export function CaptionDemo() {
  return (
    <div className="caption-demo" aria-hidden="true">
      The moment
      <br />
      <mark>that sells.</mark>
    </div>
  );
}

export function BrandSwatches() {
  return (
    <div className="swatches" aria-hidden="true">
      <i style={{ background: "#2e7cf6" }} />
      <i style={{ background: "#0a1b33" }} />
      <i style={{ background: "#ffd23f" }} />
      <i style={{ background: "#ffe6d6" }} />
      <i className="aa">Aa</i>
    </div>
  );
}

export function RefundStat() {
  return (
    <div className="center">
      <div className="big-stat">7 days</div>
      <div style={{ color: "var(--muted)", fontSize: 14, marginTop: 6 }}>full refund window after delivery</div>
    </div>
  );
}

/* ---------- process step illustrations ---------- */

/** The real plans and prices, from lib/config.ts. */
export function PlanList() {
  return (
    <div className="mock">
      {PLANS.map((p) => (
        <div className="row" key={p.id}>
          <span>{p.name}</span>
          <b>${p.price}{p.billing === "per month" ? "/mo" : ""}</b>
        </div>
      ))}
    </div>
  );
}

/** Mirrors the real form on /start. */
export function MockBooking() {
  return (
    <div className="mock" aria-hidden="true">
      <div className="lbl">Link to your episode</div>
      <div className="field-mock" style={{ borderColor: "#2e7cf6", background: "#f0f5ff", color: "#0a1b33" }}>drive.google.com/your-episode</div>
      <div className="field-mock">Notes: who is your buyer?</div>
      <div className="btn-mock">Send my video</div>
    </div>
  );
}

/** What every delivery includes (no fake file names). */
export function DeliveryChecklist() {
  return (
    <div className="mock">
      <div className="row"><span>Vertical shorts (9:16)</span><span className="lbl">Included</span></div>
      <div className="row"><span>Captions and your branding</span><span className="lbl">Included</span></div>
      <div className="row"><span>Ready for LinkedIn, YouTube and X</span><span className="lbl">Included</span></div>
    </div>
  );
}
