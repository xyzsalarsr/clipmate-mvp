/* Small decorative UI mockups used across the page (pure CSS, no images). */

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M8.1 13.4 4.7 10l-1.1 1.1 4.5 4.5 9-9-1.1-1.1z" />
  </svg>
);
export { Check };

export function HeroBackground() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <span className="blob b1" />
      <span className="blob b2" />
      <span className="blob b3" />
      <span className="blob b4" />
      <div className="hero-grid" />
      <div className="hero-beam" />
    </div>
  );
}

export function Waveform() {
  const bars = [18, 34, 52, 28, 64, 40, 70, 30, 56, 22, 46, 66, 36, 58, 26, 48, 38, 62, 24, 44];
  return (
    <>
      <div className="wave">
        {bars.map((h, i) => (
          <i key={i} style={{ height: h, animationDelay: `${(i % 7) * -0.18}s` }} />
        ))}
      </div>
      <span className="chip ok float" style={{ top: 16, left: 14 }}>Ums removed</span>
      <span className="chip float" style={{ bottom: 16, right: 14, animationDelay: "-2s" }}>38:24 → 34:10</span>
      <span className="chip blue float" style={{ top: 16, right: 14, animationDelay: "-1s" }}>Audio leveled</span>
    </>
  );
}

export function Phones() {
  return (
    <div className="phones">
      <div className="phone">
        <div className="screen">
          <div className="cap">Keep <b>showing</b> up.</div>
          <div className="bar" />
        </div>
      </div>
      <div className="phone alt">
        <div className="screen">
          <div className="cap">Your best <b>ideas</b> deserve a voice.</div>
          <div className="bar" />
        </div>
      </div>
    </div>
  );
}

export function StatusList() {
  return (
    <div className="status">
      <div className="status-row"><div>Video received<small>Mon, 10:24</small></div><span className="tag-done">Done</span></div>
      <div className="status-row"><div>Editing<small>Your editor is on it</small></div><span className="tag-live">Live</span></div>
      <div className="status-row"><div>In your inbox<small>Thursday</small></div><span className="tag-wait">Day 3</span></div>
    </div>
  );
}

export function EditorTimeline() {
  return (
    <div className="timeline">
      <div className="tl-head"><span>The art of showing up · Ep. 12</span><span>00:42</span></div>
      <div className="track"><span className="c1" style={{ left: "4%", width: "30%" }} /><span className="c1" style={{ left: "38%", width: "22%" }} /><span className="c1" style={{ left: "64%", width: "30%" }} /></div>
      <div className="track"><span className="c2" style={{ left: "10%", width: "18%" }} /><span className="c2" style={{ left: "52%", width: "26%" }} /></div>
      <div className="track"><span className="c3" style={{ left: "4%", width: "90%" }} /></div>
      <div className="playhead" />
    </div>
  );
}

export function DeliveryRing() {
  return (
    <div className="ring">
      <div>
        <span>
          <b>3 days</b>
          <small>or less</small>
        </span>
      </div>
    </div>
  );
}

export function CaptionDemo() {
  return (
    <div className="caption-demo">
      Make something
      <br />
      <mark>worth sharing.</mark>
    </div>
  );
}

export function BrandSwatches() {
  return (
    <div className="swatches">
      <i style={{ background: "#2e7cf6" }} />
      <i style={{ background: "#0a1b33" }} />
      <i style={{ background: "#ffd23f" }} />
      <i style={{ background: "#ffe6d6" }} />
      <i className="aa">Aa</i>
    </div>
  );
}

export function Shield() {
  return (
    <div className="shield">
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    </div>
  );
}

/* ---------- process step mockups ---------- */
export function MockBooking() {
  return (
    <div className="mock">
      <div className="lbl">What do you need?</div>
      <div className="field-mock" style={{ borderColor: "#2e7cf6", background: "#f0f5ff", color: "#0a1b33" }}>● 2 premium shorts</div>
      <div className="field-mock">drive.google.com/your-episode</div>
      <div className="btn-mock">Claim my spot · $99</div>
    </div>
  );
}

export function MockCheckout() {
  return (
    <div className="mock">
      <div className="row"><span className="lbl">Clipmate founding offer</span><b>$99</b></div>
      <div className="row"><span>Card · Apple Pay · PayPal</span><span className="tag-done">Paid</span></div>
      <div className="row"><span>Subscription</span><span className="lbl">None, ever</span></div>
    </div>
  );
}

export function MockInbox() {
  return (
    <div className="mock">
      <div className="row"><b>Your clips are ready 🎉</b><span className="lbl">Day 3</span></div>
      <div className="row"><span>short-01_final.mp4</span><span className="tag-done">Ready</span></div>
      <div className="row"><span>short-02_final.mp4</span><span className="tag-done">Ready</span></div>
    </div>
  );
}
