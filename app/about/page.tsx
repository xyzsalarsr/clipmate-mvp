import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";
import { HeroBackground } from "@/components/Visuals";
import { Founders } from "@/components/Founders";
import {
  CAL_URL,
  CANCEL_POLICY,
  CONTACT_EMAIL,
  DELIVERY_CLIPS,
  DELIVERY_FULL_EPISODE,
  LOWEST_PRICE,
  REFUND_POLICY,
  SITE_NAME,
  SITE_URL,
} from "@/lib/config";

const PATH = "/about";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "About Clipmate: Podcast Clips Made by Creators";
const DESCRIPTION =
  "Clipmate is a podcast clipping service run by creators. A human editor picks the moments your buyers care about, and every clip is checked by a founder before it ships.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: "website", url: PATH, siteName: SITE_NAME, title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: `${TITLE} | ${SITE_NAME}`,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "About", item: PAGE_URL },
      ],
    },
  ],
};

const BELIEFS: [string, string][] = [
  [
    "Judgment beats volume",
    "A few clips that speak to your buyer do more for your business than a pile of clips picked by how loud they are.",
  ],
  [
    "People pick the moments",
    "A real editor watches your episode with your buyer in mind. We do not hand the choice to an algorithm.",
  ],
  [
    "Every clip gets checked",
    "Every order goes through one of the founders before it reaches you. Nothing ships without a second look.",
  ],
  [
    "Low risk to start",
    `You can start with a single clip for $${LOWEST_PRICE}. ${REFUND_POLICY}`,
  ],
];

export default function About() {
  return (
    <>
      <JsonLd data={schema} />
      <Nav />
      <main>
        <header className="hero">
          <HeroBackground />
          <div className="wrap hero-inner">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>About</span>
            </nav>
            <h1>
              We know the hours
              <br />
              <span className="hl">behind an edit.</span>
            </h1>
            <p className="lead">
              {SITE_NAME} turns podcast episodes into short clips for YouTube, TikTok and Instagram. We made YouTube
              videos ourselves before starting it, so we built the service we would have wanted: send an episode, get
              back clips picked for the people you sell to.
            </p>
          </div>
        </header>

        <section style={{ paddingTop: 0 }}>
          <article className="wrap article">
            <h2>Why we started Clipmate</h2>
            <p>
              Founders and B2B teams record great conversations, then the episode sits there. Turning it into clips
              takes hours: watching it back, finding the moments, cutting, captioning, branding. Most teams do not have
              those hours, and AI tools still leave someone to review and fix the results.
            </p>
            <p>
              We started {SITE_NAME} to take that work off your plate. Our focus is podcasts that exist to win
              customers: founders, SaaS companies and business or marketing shows. For them, the right clip is the one
              that speaks to a buyer, not the one with the most noise.
            </p>
          </article>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">What we believe</p>
            <h2>How we <span className="hl">work.</span></h2>
          </div>
          <div className="wrap about-grid">
            {BELIEFS.map(([title, text]) => (
              <div className="duo-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p className="center form-note" style={{ marginTop: 24 }}>
            {DELIVERY_CLIPS} {DELIVERY_FULL_EPISODE} {CANCEL_POLICY}
          </p>
        </section>

        <Founders />

        <section className="final">
          <div className="wrap" style={{ position: "relative" }}>
            <h2>
              Talk to us
              <br />
              <span className="hl">about your show.</span>
            </h2>
            <p className="lead">
              Book a 30-minute call or email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
            <div className="hero-ctas">
              <a href={CAL_URL} target="_blank" rel="noopener" className="btn btn-primary btn-lg">Book a call</a>
              <Link href="/podcast-clipping-service" className="btn btn-ghost btn-lg">How it works</Link>
            </div>
            <p className="form-note" style={{ marginTop: 24 }}>
              <Link href="/pricing">Pricing</Link>
              {" · "}
              <Link href="/podcast-clips-for-lead-generation">Podcast clips for lead generation</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
