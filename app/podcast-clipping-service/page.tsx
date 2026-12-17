import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { CaseStudy } from "@/components/CaseStudy";
import { JsonLd } from "@/components/JsonLd";
import { HeroBackground } from "@/components/Visuals";
import {
  CANCEL_POLICY, DELIVERY_CLIPS, DELIVERY_FULL_EPISODE, LOWEST_PRICE, PLANS,
  REFUND_POLICY, SITE_NAME, SITE_URL, UNLIMITED_POLICY,
} from "@/lib/config";

const PATH = "/podcast-clipping-service";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "Podcast Clipping Service with a Human Editor";
const DESCRIPTION =
  `Done-for-you podcast clips: a human editor picks the moments your buyers care about and cuts 9:16 shorts for YouTube, TikTok and Instagram. ${DELIVERY_CLIPS} From $${LOWEST_PRICE}.`;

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
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: `${TITLE} | ${SITE_NAME}`,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#service` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Podcast clipping service", item: PAGE_URL },
      ],
    },
  ],
};

const INCLUDED = [
  "A human editor watches your whole episode and picks the moments",
  "Vertical 9:16 shorts for YouTube Shorts, TikTok and Instagram Reels",
  "A strong hook in the first second",
  "Word-perfect captions, because most people watch on mute",
  "Your colors, fonts and logo on every clip",
  "2 revision rounds per short",
  "Every clip reviewed before it reaches you",
];

const STEPS: [string, string][] = [
  ["Pick a plan", "Pay on Gumroad with card, Apple Pay or PayPal. Start with one clip or a monthly plan."],
  ["Send your episode", "Paste a Google Drive, Dropbox or YouTube link and tell us who your buyer is."],
  ["Your editor gets to work", "Moments picked for your buyer, cut with hooks, captions and your branding."],
  ["Delivered, ready to post", `${DELIVERY_CLIPS} Files arrive by email, ready to upload.`],
];

const FAQ: [string, string][] = [
  ["What is a podcast clipping service?", "A team that turns your long episodes into short vertical videos for you. With Clipmate Studio you send the episode and get finished shorts back. There is no software to learn and no moments to pick."],
  ["How is this different from an AI clipping tool?", "AI tools cut on volume, laughter and keywords, and you still review and fix every clip. Our editor picks the moments that answer a real question your customers have, then edits and checks each clip by hand."],
  ["How long does delivery take?", `${DELIVERY_CLIPS} ${DELIVERY_FULL_EPISODE} The clock starts when we have your episode.`],
  ["How many clips do I get?", `Pilot is 1 short. Growth and Scale are unlimited, with no monthly cap. ${UNLIMITED_POLICY} Scale also includes full episode edits.`],
  ["How many clips should I make from one episode?", "It depends on the episode. Your editor watches the whole episode and cuts every moment that answers a real buyer question and makes sense on its own, so a dense episode gives more clips than a light one. A few strong clips do more than many weak ones. On Growth and Scale there is no cap: ask for as many as you like, one request at a time."],
  ["Do you work with podcasts outside the US?", "Yes. Everything happens online: you send a Google Drive, Dropbox or YouTube link and get your clips back by email, so we work with podcasts anywhere. Captions are in English."],
  ["What can I send?", "Podcast episodes, interviews, webinars and talking-head videos. A Google Drive, Dropbox or YouTube link is all we need."],
  ["Can I ask for changes?", "Yes. Every short includes two revision rounds. Just reply to the delivery email."],
  ["What if I'm not happy?", REFUND_POLICY],
];

export default function PodcastClippingService() {
  return (
    <>
      <JsonLd data={schema} />
      <Nav />
      <main>
        <header className="hero">
          <HeroBackground />
          <div className="wrap hero-inner">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Podcast clipping service</span>
            </nav>
            <h1>
              The podcast clipping service
              <br />
              <span className="hl">with a real editor.</span>
            </h1>
            <p className="lead">
              Clipmate Studio is a done-for-you podcast clipping service for founders, SaaS companies and B2B podcasts. You
              send an episode, and a human editor picks the
              moments your buyers care about and cuts them into vertical shorts for YouTube, TikTok and Instagram.
            </p>
            <div className="hero-ctas">
              <a href="/#offer" className="btn btn-primary btn-lg">See plans from ${LOWEST_PRICE}</a>
              <a href="/#call" className="btn btn-ghost btn-lg">Book a call</a>
            </div>
            <p className="hero-note">{DELIVERY_CLIPS} {REFUND_POLICY}</p>
          </div>
        </header>

        <section style={{ paddingTop: 24 }}>
          <div className="wrap svc-grid">
            <div>
              <p className="eyebrow">What you get</p>
              <h2>Finished clips, <span className="soft">not another tool to learn.</span></h2>
              <p className="lead">
                Most clipping options give you software and leave the judgment to you. We do the whole job: watch,
                pick, cut, caption, brand and check.
              </p>
            </div>
            <div className="duo-card">
              <ul className="checks" style={{ marginBottom: 0 }}>
                {INCLUDED.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">How it works</p>
            <h2>From episode to <span className="hl">ready-to-post</span> in 4 steps.</h2>
          </div>
          <ol className="wrap svc-steps">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="num">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">Your options</p>
            <h2>Clipping service vs <span className="soft">AI tools and freelancers.</span></h2>
          </div>
          <div className="wrap compare">
            <div className="col">
              <h3>AI clipping tools</h3>
              <ul><li>Pick the loudest moment, not the useful one</li><li>Miss the point your buyer cares about</li><li>Generic captions and layouts</li><li>You still fix every clip</li></ul>
            </div>
            <div className="col us">
              <h3>Clipmate Studio</h3>
              <ul><li>An editor picks the moments that sell</li><li>9:16 vertical, ready for YouTube, TikTok and Instagram</li><li>Consistent, on-brand quality</li><li>First clips in 3 business days</li></ul>
            </div>
            <div className="col">
              <h3>Freelance editor</h3>
              <ul><li>Takes time to find and test</li><li>Quality varies</li><li>Availability can change</li><li>You brief each new editor on your brand</li></ul>
            </div>
          </div>
          <p className="center form-note" style={{ marginTop: 20 }}>
            <Link href="/compare/opus-clip-alternative">Read the full Clipmate Studio vs Opus Clip comparison</Link>
          </p>
        </section>

        <CaseStudy />

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">Pricing</p>
            <h2>Start with one clip. <span className="hl">Scale when it works.</span></h2>
            <p className="lead">{CANCEL_POLICY} <Link href="/pricing">Compare plans in detail</Link>.</p>
          </div>
          <div className="wrap offer-grid plans">
            {PLANS.map((plan) => (
              <article key={plan.id} className={`offer${plan.popular ? " featured" : ""}`}>
                <h3>{plan.name}</h3>
                <p>{plan.pitch}</p>
                <div className="price">
                  <span className="now">${plan.price}</span>
                  <span className="save">{plan.billing}</span>
                </div>
                <ul className="checks">
                  {plan.features.map((f) => <li key={f} className={f.endsWith(":") ? "lead-in" : undefined}>{f}</li>)}
                </ul>
                <a href="/#offer" className={`btn ${plan.popular ? "btn-primary" : "btn-ghost"}`}>{plan.cta}</a>
              </article>
            ))}
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">FAQ</p>
            <h2>Questions about <span className="hl">our clipping service</span></h2>
          </div>
          <div className="wrap faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final">
          <div className="wrap" style={{ position: "relative" }}>
            <h2>
              Your best sales pitch
              <br />
              <span className="hl">is already recorded.</span>
            </h2>
            <p className="lead">Send us one episode. Start with a single clip for ${LOWEST_PRICE}.</p>
            <div className="hero-ctas">
              <a href="/#offer" className="btn btn-primary btn-lg">See plans</a>
              <a href="/#call" className="btn btn-ghost btn-lg">Book a call</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
