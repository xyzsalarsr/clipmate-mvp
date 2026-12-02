"use client";

import { useRef, useState } from "react";
import { SAMPLES, type Sample } from "@/data/samples";

function SampleCard({ sample }: { sample: Sample }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [showRaw, setShowRaw] = useState(false);
  const [playing, setPlaying] = useState(false);
  const src = showRaw && sample.rawVideoUrl ? sample.rawVideoUrl : sample.videoUrl;

  const play = () => {
    const v = ref.current;
    if (!v) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const pause = () => {
    ref.current?.pause();
    setPlaying(false);
  };
  const toggle = () => (playing ? pause() : play());

  const switchVersion = (raw: boolean) => {
    if (raw === showRaw) return;
    pause();
    setShowRaw(raw);
  };

  return (
    <article className="work-card">
      <div
        className="work-video"
        onMouseEnter={play}
        onMouseLeave={pause}
      >
        <video
          key={src}
          ref={ref}
          src={src}
          poster={sample.posterUrl}
          preload="none"
          muted
          loop
          playsInline
          onClick={toggle}
          aria-label={`${sample.title} (${showRaw ? "raw source" : "edited clip"})`}
        />
        {!playing && (
          <button type="button" className="work-play" onClick={play} aria-label="Play clip">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          </button>
        )}
      </div>

      {sample.rawVideoUrl && (
        <div className="work-toggle" role="group" aria-label="Show version">
          <button type="button" aria-pressed={showRaw} onClick={() => switchVersion(true)}>Before</button>
          <button type="button" aria-pressed={!showRaw} onClick={() => switchVersion(false)}>After</button>
        </div>
      )}

      <div className="work-meta">
        <span>{sample.source}</span>
        <b>{sample.title}</b>
      </div>
    </article>
  );
}

/** "Recent work": real samples from data/samples.ts. Renders nothing while the list is empty. */
export function RecentWork() {
  if (!SAMPLES.length) return null;
  return (
    <section id="work">
      <div className="wrap center">
        <p className="eyebrow">Recent work</p>
        <h2>
          Real clips from <span className="hl">real episodes.</span>
        </h2>
        <p className="lead">Tap a clip to play it. Use Before / After to see the raw source next to the edit.</p>
      </div>
      <div className="wrap work-grid">
        {SAMPLES.slice(0, 6).map((s) => <SampleCard key={s.videoUrl} sample={s} />)}
      </div>
    </section>
  );
}
