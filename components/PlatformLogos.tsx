import { siInstagram, siYoutube } from "simple-icons";

// YouTube and Instagram marks from Simple Icons (CC0). LinkedIn is not in Simple Icons,
// so it is drawn as a plain "in" mark. Shown in grey, brand color on hover.
const LINKEDIN_PATH =
  "M3 3h18v18H3V3Zm4.2 7.4v7.2h2.3v-7.2H7.2Zm1.15-3.6a1.33 1.33 0 1 0 0 2.66 1.33 1.33 0 0 0 0-2.66Zm3.15 3.6v7.2h2.3v-3.9c0-1 .2-2 1.45-2s1.25 1.17 1.25 2.06v3.84h2.3v-4.3c0-2.1-.45-3.72-2.9-3.72-1.18 0-1.97.65-2.3 1.26h-.03v-1.08H11.5Z";

const PLATFORMS = [
  { path: LINKEDIN_PATH, hex: "0A66C2", label: "LinkedIn" },
  { path: siYoutube.path, hex: siYoutube.hex, label: "YouTube" },
  { path: siInstagram.path, hex: siInstagram.hex, label: "Instagram" },
];

export function PlatformLogos() {
  return (
    <div className="platform-row">
      {PLATFORMS.map(({ path, hex, label }) => (
        <span key={label} className="platform" style={{ ["--brand" as string]: `#${hex}` }}>
          <svg viewBox="0 0 24 24" width="22" height="22" role="img" aria-label={label}>
            <path d={path} fillRule="evenodd" />
          </svg>
          {label}
        </span>
      ))}
    </div>
  );
}
