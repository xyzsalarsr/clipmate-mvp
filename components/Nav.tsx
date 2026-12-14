import Link from "next/link";
import { siYoutube } from "simple-icons";
import { CAL_URL, COMPANY_NAME, CONTACT_EMAIL, PLANS, YOUTUBE_URL } from "@/lib/config";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Clipmate Studio home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="Clipmate Studio logo" width={28} height={28} />
      <span>
        clipmate<span className="dot">.</span><span className="studio">studio</span>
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
            <a href="/#results">Results</a>
            <a href="/#offer">Plans</a>
            <a href="/#process">How it works</a>
            <a href="/#call">Book a call</a>
            <a href="/#faq">FAQ</a>
            <a href="/#offer" className="btn btn-primary btn-sm">See plans</a>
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
        <div className="foot-inner">
        <div className="foot-top">
          <div>
            <Brand />
            <p>Vertical clips from your podcast for YouTube, TikTok and Instagram, cut by a real editor. First clips in 3 business days.</p>
            <div className="foot-social">
              <a href={YOUTUBE_URL} target="_blank" rel="noopener me" aria-label="Clipmate Studio on YouTube" title="Clipmate Studio on YouTube">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={siYoutube.path} /></svg>
              </a>
            </div>
          </div>
          <div className="foot-col">
            <h4>Plans</h4>
            <Link href="/pricing">Pricing</Link>
            {PLANS.map((p) => <a key={p.id} href="/pricing">{p.name}</a>)}
          </div>
          <div className="foot-col">
            <h4>Company</h4>
            <Link href="/about">About</Link>
            <Link href="/work">Our work</Link>
            <Link href="/podcast-clipping-service">Podcast clipping service</Link>
            <Link href="/podcast-clips-for-lead-generation">Podcast clips for lead generation</Link>
            <Link href="/compare/opus-clip-alternative">Clipmate Studio vs Opus Clip</Link>
            <Link href="/ai-clipper-vs-human-editor">AI clipper vs human editor</Link>
            <Link href="/blog">Blog</Link>
            <a href="/#process">How it works</a>
            <a href="/#call">Book a call</a>
            <a href="/#faq">FAQ</a>
            <a href={CAL_URL} target="_blank" rel="noopener">Cal.com booking</a>
          </div>
          <div className="foot-col">
            <h4>Legal</h4>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
          </div>
          <div>
            <a href="/#offer" className="btn btn-primary btn-sm">See plans</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>Company: {COMPANY_NAME} · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></span>
          <span>© {year} {COMPANY_NAME}. All rights reserved. Payments processed by Gumroad.</span>
        </div>
        </div>
      </div>
    </footer>
  );
}
