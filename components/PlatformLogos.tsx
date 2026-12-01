import { siApplepodcasts, siInstagram, siSpotify, siTiktok, siX, siYoutube } from "simple-icons";

// Brand marks from Simple Icons (CC0). Shown in grey, brand color on hover.
const PLATFORMS = [
  { icon: siYoutube, label: "YouTube" },
  { icon: siTiktok, label: "TikTok" },
  { icon: siInstagram, label: "Instagram" },
  { icon: siSpotify, label: "Spotify" },
  { icon: siApplepodcasts, label: "Apple Podcasts" },
  { icon: siX, label: "X" },
];

export function PlatformLogos() {
  return (
    <div className="platform-row">
      {PLATFORMS.map(({ icon, label }) => (
        <span key={label} className="platform" style={{ ["--brand" as string]: `#${icon.hex}` }}>
          <svg viewBox="0 0 24 24" width="22" height="22" role="img" aria-label={label}>
            <path d={icon.path} />
          </svg>
          {label}
        </span>
      ))}
    </div>
  );
}
