import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";
import { HeroBackground } from "@/components/Visuals";
import { CaseStudy } from "@/components/CaseStudy";
import { RecentWork } from "@/components/RecentWork";
import { Testimonials } from "@/components/Testimonials";
import { CAL_URL, LOWEST_PRICE, SITE_NAME, SITE_URL } from "@/lib/config";

const PATH = "/work";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "Our Work: Podcast Clip Case Studies";
const DESCRIPTION =
  "Real clips and results from Clipmate Studio: one Short cut from a long-form video reached 2.4M views and +1.7K subscribers. See the clip, source and numbers.";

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
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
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
        { "@type": "ListItem", position: 2, name: "Our work", item: PAGE_URL },
      ],
    },
  ],
};

/** How we pick and cut a moment. Our own process, the same for every client. */
const STEPS: [string, string][] = [
  [
    "Watch the whole thing",
    "An editor watches the full episode or video with your audience in mind. No transcript skimming, no auto-detected highlights.",
  ],
  [
    "Pick moments that stand alone",
    "A good clip opens on a complete thought, has a turn the viewer did not see coming, and ends on a line worth remembering.",
  ],
  [
    "Cut the first seconds hard",
    "Most viewers decide in the opening seconds. We start on the hook and remove every warm-up sentence.",
  ],
  [
    "Captions and framing that look like you",
    "Vertical framing that keeps the speaker in shot, captions in your style, and nothing hidden behind the platform buttons.",
  ],
];

export default function WorkPage() {
  return (
    <>
      <JsonLd data={schema} />
      <Nav />
      <main>
        <header className="hero">
          <HeroBackground />
          <div className="wrap hero-inner">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Our work</span>
            </nav>
            <h1>
              Real clips.
              <br />
              <span className="hl">Real numbers.</span>
            </h1>
            <p className="lead">
              Every case on this page is a real client, a real clip and a number from their own analytics. We add a
              new case only when the client says we can share it.
            </p>
          </div>
        </header>

        <CaseStudy cta={{ href: "/pricing", label: `Start with one clip for $${LOWEST_PRICE}` }} />

        <RecentWork />

        <section>
          <div className="wrap center">
            <p className="eyebrow">How we pick the moment</p>
            <h2>
              The same process <span className="hl">for every clip.</span>
            </h2>
          </div>
          <div className="wrap about-grid">
            {STEPS.map(([title, text]) => (
              <div className="duo-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p className="center form-note" style={{ marginTop: 24 }}>
            Read more in <Link href="/podcast-clips-for-lead-generation">podcast clips for lead generation</Link> and{" "}
            <Link href="/ai-clipper-vs-human-editor">AI clipper vs human editor</Link>.
          </p>
        </section>

        <Testimonials />

        <section className="final">
          <div className="wrap" style={{ position: "relative" }}>
            <h2>
              Want a clip like this
              <br />
              <span className="hl">from your show?</span>
            </h2>
            <p className="lead">
              Start with one clip for ${LOWEST_PRICE}, or book a call and tell us about your podcast.
            </p>
            <div className="hero-ctas">
              <Link href="/pricing" className="btn btn-primary btn-lg">See plans</Link>
              <a href={CAL_URL} target="_blank" rel="noopener" className="btn btn-ghost btn-lg">Book a call</a>
            </div>
            <p className="form-note" style={{ marginTop: 24 }}>
              <Link href="/podcast-clipping-service">Podcast clipping service</Link>
              {" · "}
              <Link href="/about">About us</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
