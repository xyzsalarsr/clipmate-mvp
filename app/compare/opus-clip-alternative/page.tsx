import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";
import { HeroBackground } from "@/components/Visuals";
import { DELIVERY_CLIPS, LOWEST_PRICE, REFUND_POLICY, SITE_NAME, SITE_URL } from "@/lib/config";

const PATH = "/compare/opus-clip-alternative";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "Opus Clip Alternative: Clipmate Studio vs Opus Clip";
const DESCRIPTION =
  "Opus Clip is AI software you run yourself. Clipmate Studio is a done-for-you service where a human editor picks the moments your buyers care about. Compare the two.";
/** Competitor details below were checked against public sources on this date. Re-check before editing. */
const CHECKED = "December 2026";
/** Last real content change. Only move this when the page content changes. */
const MODIFIED = "2026-12-12";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: "article", url: PATH, siteName: SITE_NAME, title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#service` },
      dateModified: MODIFIED,
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Clipmate Studio vs Opus Clip", item: PAGE_URL },
      ],
    },
  ],
};

const ROWS: [string, string, string][] = [
  ["What it is", "A done-for-you clipping service", "Self-serve AI clipping software"],
  ["Who picks the moments", "A human editor who knows your buyer", "AI, ranked by a virality score"],
  ["Your work per episode", "Send a link and who your buyer is", "Upload, review, edit and export the clips"],
  ["Captions and branding", "Done for you on every clip", "AI captions and caption templates you set up"],
  ["How many clips", "Hand-picked shorts, unlimited on monthly plans (one at a time)", "Many clips from each upload"],
  ["Speed", "First clips in 3 business days", "Software runs on your upload; you then review and export"],
  ["Changes", "2 revision rounds per short", "You make edits yourself"],
  ["Pricing model", `From $${LOWEST_PRICE} for one clip, then monthly plans`, "Free plan, then Starter at $15/mo and Pro at $29/mo; Business is custom"],
];

const FAQ: [string, string][] = [
  ["Is Clipmate Studio an AI clipping tool like Opus Clip?", "No. Clipmate Studio is a service, not software. A human editor watches your episode, picks the moments, edits the clips and checks them before they reach you."],
  ["Is Clipmate Studio more expensive than Opus Clip?", `Usually, yes. A software subscription costs less than an editor's time. With Clipmate Studio you pay for finished, reviewed clips instead of doing the work yourself. You can try one clip for $${LOWEST_PRICE}.`],
  ["Can I use both?", "Yes. Some teams use an AI tool for fast, high-volume clips and a human editor for the clips that need to sell to a specific buyer."],
  ["How fast is Clipmate Studio?", `${DELIVERY_CLIPS} AI tools return clips within minutes, but you still need time to review and fix them.`],
  ["What if I'm not happy with Clipmate Studio?", REFUND_POLICY],
];

export default function OpusClipAlternative() {
  return (
    <>
      <JsonLd data={schema} />
      <Nav />
      <main>
        <header className="hero">
          <HeroBackground />
          <div className="wrap hero-inner">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Clipmate Studio vs Opus Clip</span>
            </nav>
            <h1>
              Clipmate Studio vs Opus Clip:
              <br />
              <span className="hl">an editor or an AI tool?</span>
            </h1>
            <p className="lead">
              Opus Clip is AI software that cuts many clips from your video for you to review. Clipmate Studio is a
              done-for-you service: a human editor picks the few moments your buyers care about and delivers them
              ready to post.
            </p>
            <div className="hero-ctas">
              <Link href="/pricing" className="btn btn-primary btn-lg">Try one clip for ${LOWEST_PRICE}</Link>
              <a href="/#call" className="btn btn-ghost btn-lg">Book a call</a>
            </div>
          </div>
        </header>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">Side by side</p>
            <h2>The short version</h2>
          </div>
          <div className="wrap">
            <div className="plan-table-wrap">
              <table className="plan-table compare-table">
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Feature</span></th>
                    <th scope="col">Clipmate Studio<small>Human editor service</small></th>
                    <th scope="col">Opus Clip<small>AI software</small></th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map(([label, us, them]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{us}</td>
                      <td>{them}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="center form-note" style={{ marginTop: 14 }}>
              Opus Clip details from{" "}
              <a href="https://www.opus.pro/pricing" target="_blank" rel="noopener nofollow">their pricing page</a>, as of {CHECKED}.
              Its free plan adds a watermark to animated caption templates and keeps exports for 3 days. Plans change
              often, so check the page for current prices. Updated <time dateTime={MODIFIED}>December 12, 2026</time>.
            </p>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">The real difference</p>
            <h2>Volume vs <span className="hl">judgment.</span></h2>
            <p className="lead">
              AI clippers find moments by signals like energy, laughter and keywords, then score them. That is fast
              and cheap, and it works well for entertainment. For a B2B show, the clip that wins a customer is often a
              quiet, clear answer to a question your buyer has. That takes someone who knows who you sell to.
            </p>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap duo">
            <div className="duo-card accent">
              <h3>Choose Clipmate Studio if</h3>
              <ul className="checks" style={{ margin: "14px 0 0" }}>
                <li>Your podcast exists to win customers</li>
                <li>You want finished clips, not another tool to run</li>
                <li>You care which moments go out, not how many</li>
                <li>Nobody on your team has time to review and fix clips</li>
              </ul>
            </div>
            <div className="duo-card">
              <h3>Choose Opus Clip if</h3>
              <ul className="checks" style={{ margin: "14px 0 0" }}>
                <li>You want many clips quickly and at a low cost</li>
                <li>You or your team have time to review and edit</li>
                <li>You prefer full control inside a self-serve tool</li>
                <li>Your content is broad entertainment rather than B2B</li>
              </ul>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">FAQ</p>
            <h2>Questions about <span className="hl">switching</span></h2>
          </div>
          <div className="wrap faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <p className="center form-note" style={{ marginTop: 24 }}>
            <Link href="/podcast-clipping-service">How our podcast clipping service works</Link>
            {" · "}
            <Link href="/pricing">See all plans</Link>
            {" · "}
            <Link href="/ai-clipper-vs-human-editor">AI clipper vs human editor</Link>
            {" · "}
            <Link href="/blog/podcast-clipping-services-compared">Podcast clipping services compared</Link>
            {" · "}
            <Link href="/blog/what-is-a-clipping-agency">What is a clipping agency?</Link>
          </p>
        </section>

        <section className="final">
          <div className="wrap" style={{ position: "relative" }}>
            <h2>
              See what an editor
              <br />
              <span className="hl">picks from your episode.</span>
            </h2>
            <p className="lead">Start with a single clip for ${LOWEST_PRICE}. {REFUND_POLICY}</p>
            <div className="hero-ctas">
              <Link href="/pricing" className="btn btn-primary btn-lg">See plans</Link>
              <a href="/#call" className="btn btn-ghost btn-lg">Book a call</a>
            </div>
            <p className="form-note" style={{ marginTop: 24 }}>
              Opus Clip is a trademark of its owner. Clipmate Studio is not affiliated with or endorsed by Opus Clip.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
