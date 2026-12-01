import Link from "next/link";
import { publicConfig, CAL_URL } from "@/lib/config";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Clipmate home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="" width={28} height={28} />
      <span>
        clipmate<span className="dot">.</span>
      </span>
    </Link>
  );
}

export function Nav({ minimal = false }: { minimal?: boolean }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Brand />
        {!minimal && (
          <div className="nav-links">
            <a href="#offer">Offer</a>
            <a href="#process">How it works</a>
            <a href="#call">Book a call</a>
            <a href="#faq">FAQ</a>
            <a href="#book" className="btn btn-primary btn-sm">Claim my spot</a>
          </div>
        )}
      </div>
    </nav>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="foot">
        <div className="foot-top">
          <div>
            <Brand />
            <p>Real editors. Scroll-stopping clips. Delivered in 3 business days.</p>
          </div>
          <div className="foot-col">
            <h4>Offer</h4>
            <a href="/#offer">Podcast edit</a>
            <a href="/#offer">Premium shorts</a>
            <a href="/#book">Claim a spot</a>
          </div>
          <div className="foot-col">
            <h4>Company</h4>
            <a href="/#process">How it works</a>
            <a href="/#call">Book a call</a>
            <a href="/#faq">FAQ</a>
          </div>
          <div className="foot-col">
            <h4>Contact</h4>
            <a href={`mailto:${publicConfig.contactEmail}`}>Email us</a>
            <a href={CAL_URL} target="_blank" rel="noopener">Cal.com</a>
            <a href="/#faq">Refund guarantee</a>
          </div>
          <div>
            <a href="/#book" className="btn btn-primary btn-sm">Claim my spot</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {year} Clipmate. All rights reserved.</span>
          <span>Payments securely processed by Gumroad.</span>
        </div>
        <div className="wordmark" aria-hidden="true">clipmate.</div>
      </div>
    </footer>
  );
}
