import Link from "next/link";
import { publicConfig } from "@/lib/config";

export function Brand({ small = false }: { small?: boolean }) {
  const size = small ? 24 : 30;
  return (
    <Link href="/" className="brand" style={small ? { fontSize: 17 } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="" width={size} height={size} style={{ width: size, height: size }} />
      clipmate.
    </Link>
  );
}

export function Nav({ minimal = false }: { minimal?: boolean }) {
  return (
    <nav className="nav">
      <div className="wrap">
        <Brand />
        {!minimal && (
          <div className="nav-links">
            <a href="#offer">Offer</a>
            <a href="#how">How it works</a>
            <a href="#faq">FAQ</a>
            {publicConfig.callLink && (
              <a href={publicConfig.callLink} target="_blank" rel="noopener">
                Book a call
              </a>
            )}
            <a href="#book" className="btn btn-primary">
              Book my spot
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Brand small />
        <span>
          Good content deserves to be seen. · <a href={`mailto:${publicConfig.contactEmail}`}>Contact</a>
        </span>
      </div>
    </footer>
  );
}
