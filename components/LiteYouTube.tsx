"use client";

import { useState } from "react";

export type Video = {
  id: string;
  title: string;
  vertical?: boolean;
  /** Use the 1280x720 thumbnail. Only for videos that have one. */
  hd?: boolean;
};

/** YouTube thumbnail that only loads the real player when tapped (keeps the page light). */
export function LiteYouTube({ video }: { video: Video }) {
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
          <img src={`https://i.ytimg.com/vi/${video.id}/${video.hd ? "maxresdefault" : "hqdefault"}.jpg`} alt={`Thumbnail: ${video.title}`} width={video.hd ? 1280 : 480} height={video.hd ? 720 : 360} loading="lazy" decoding="async" />
          <span className="yt-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
