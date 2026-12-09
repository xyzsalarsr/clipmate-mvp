import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { HeroBackground } from "@/components/Visuals";

export const metadata: Metadata = { title: "Page not found" };

/* 404 in the site's own language: an edit timeline where one clip is missing.
   Decorative only; every moving part is aria-hidden. */
function MissingClip() {
  return (
    <div className="nf-stage" aria-hidden="true">
      <div className="nf-phone">
        <div className="nf-screen">
          <span className="nf-rec"><i /> REC</span>
          <div className="nf-digits"><b>4</b><b>0</b><b>4</b></div>
          <div className="nf-cap">Clip <mark>not found.</mark></div>
          <div className="nf-bar" />
        </div>
      </div>

      <div className="nf-editor glass">
        <div className="nf-editor-head">
          <span className="nf-dots"><i /><i /><i /></span>
          <span className="nf-timecode">00:04:04</span>
        </div>
        <div className="nf-tracks">
          <div className="nf-track">
            <span className="c1" style={{ left: "3%", width: "26%" }} />
            <span className="nf-gap" style={{ left: "33%", width: "28%" }}>missing</span>
            <span className="c1" style={{ left: "65%", width: "31%" }} />
          </div>
          <div className="nf-track">
            <span className="c2" style={{ left: "3%", width: "40%" }} />
            <span className="c2" style={{ left: "47%", width: "22%" }} />
            <span className="c2" style={{ left: "73%", width: "23%" }} />
          </div>
          <div className="nf-track">
            <span className="c3" style={{ left: "3%", width: "18%" }} />
            <span className="c3" style={{ left: "25%", width: "50%" }} />
            <span className="c3" style={{ left: "79%", width: "17%" }} />
          </div>
          <span className="nf-playhead" />
        </div>
      </div>
    </div>
  );
}

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="hero nf">
        <HeroBackground />
        <div className="wrap hero-inner">
          <p className="eyebrow nf-in" style={{ animationDelay: ".05s" }}>Error 404</p>
          <h1 className="nf-in" style={{ animationDelay: ".12s" }}>
            This page didn&apos;t
            <br />
            <span className="hl">make the cut.</span>
          </h1>
          <p className="lead nf-in" style={{ animationDelay: ".2s" }}>
            The link may be old or mistyped. The good moments are still on the homepage.
          </p>
          <div className="hero-ctas nf-in" style={{ animationDelay: ".28s" }}>
            <Link href="/" className="btn btn-primary btn-lg">Back to home</Link>
            <a href="/#offer" className="btn btn-ghost btn-lg">See plans</a>
          </div>
          <div className="nf-in" style={{ animationDelay: ".38s" }}>
            <MissingClip />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
