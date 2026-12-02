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
            <a href="#results">Results</a>
            <a href="#offer">Plans</a>
            <a href="#process">How it works</a>
            <a href="#call">Book a call</a>
            <a href="#faq">FAQ</a>
            <a href="#offer" className="btn btn-primary btn-sm">See plans</a>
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
            <p>We make viral videos from your content. Real editors, delivered in 3 business days.</p>
          </div>
          <div className="foot-col">
            <h4>Plans</h4>
            <a href="/#offer">Starter</a>
            <a href="/#offer">Growth</a>
            <a href="/#offer">Pro</a>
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
            <a href="/#offer" className="btn btn-primary btn-sm">See plans</a>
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
