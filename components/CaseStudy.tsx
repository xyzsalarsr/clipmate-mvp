"use client";

import { useState } from "react";
import { Testimonial } from "@/components/Testimonial";
import { CLIENT_RESULTS, QUOTES } from "@/lib/testimonials";

type Video = { id: string; title: string; vertical?: boolean };

const ORIGINAL: Video = { id: "XF5qf8wLTik", title: "The original long-form video" };
const SHORT: Video = { id: "p2PP3XvX4gA", title: "The short: 1M+ views", vertical: true };

/** YouTube thumbnail that only loads the real player when tapped (keeps the page light). */
function LiteYouTube({ video }: { video: Video }) {
  const [play, setPlay] = useState(false);
  return (
    <div className={`yt ${video.vertical ? "yt-vertical" : ""}`}>
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} aria-label={`Play: ${video.title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
          <span className="yt-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}

export function CaseStudy() {
  return (
    <section id="results" style={{ paddingTop: 0 }}>
      <div className="wrap center">
        <p className="eyebrow">Case study · one recording, one big moment</p>
        <h2>
          From a long video to a
          <br />
          <span className="hl">million-view short.</span>
        </h2>
        <p className="lead">
          For Motive, we took one moment from a long-form video and turned it into a YouTube Short. It passed one
          million views, and their channel went from zero to 2.4K subscribers in under four months.
        </p>
      </div>

      <div className="wrap case">
        <article className="case-card">
          <div className="case-label"><span>01 / The original</span><b>Long-form video</b></div>
          <LiteYouTube video={ORIGINAL} />
          <a href={`https://www.youtube.com/watch?v=${ORIGINAL.id}`} target="_blank" rel="noopener" className="case-link">
            Watch on YouTube
          </a>
        </article>

        <div className="case-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </div>

        <article className="case-card case-card-short">
          <div className="case-label"><span>02 / The short</span><b className="case-stat">1M+ views</b></div>
          <LiteYouTube video={SHORT} />
          <a href={`https://youtube.com/shorts/${SHORT.id}`} target="_blank" rel="noopener" className="case-link">
            Watch on YouTube Shorts
          </a>
        </article>
      </div>

      <div className="wrap case-proof">
        <div className="case-results">
          {CLIENT_RESULTS.map((r) => (
            <div key={r.label} className="case-result">
              <b>{r.value}</b>
              <span>{r.label}</span>
            </div>
          ))}
        </div>
        <Testimonial quote={QUOTES.caseStudy} />
      </div>

      <div className="wrap center" style={{ marginTop: 32 }}>
        <a href="#offer" className="btn btn-primary btn-lg">Get clips like this</a>
      </div>
    </section>
  );
}
