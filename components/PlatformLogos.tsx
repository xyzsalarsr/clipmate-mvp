import { siInstagram, siTiktok, siYoutube } from "simple-icons";

// YouTube, TikTok and Instagram marks from Simple Icons (CC0).
// Shown in grey, brand color on hover.

const PLATFORMS = [
  { path: siYoutube.path, hex: siYoutube.hex, label: "YouTube" },
  { path: siTiktok.path, hex: siTiktok.hex, label: "TikTok" },
  { path: siInstagram.path, hex: siInstagram.hex, label: "Instagram" },
];

export function PlatformLogos() {
  return (
    <div className="platform-row">
      {PLATFORMS.map(({ path, hex, label }) => (
        <span key={label} className="platform" style={{ ["--brand" as string]: `#${hex}` }}>
          <svg viewBox="0 0 24 24" width="22" height="22" role="img" aria-label={`${label} logo`}>
            <title>{`${label} logo`}</title>
            <path d={path} />
          </svg>
          {label}
        </span>
      ))}
    </div>
  );
}
