import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";
import { HeroBackground } from "@/components/Visuals";
import { DELIVERY_CLIPS, LOWEST_PRICE, REFUND_POLICY, SITE_NAME, SITE_URL } from "@/lib/config";

const PATH = "/blog/what-is-a-clipping-agency";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "What Is a Clipping Agency (and Do You Need One)?";
const DESCRIPTION =
  "\"Clipping agency\" means three different things. How each model works, who it suits, and a checklist to choose between DIY, a tool, a freelancer or an agency.";
const PUBLISHED = "2026-12-12";
const MODIFIED = "2026-12-12";
/** Third-party figures below were read from the linked pages on this date. */
const CHECKED = "December 2026";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${PAGE_URL}#article`,
      headline: TITLE,
      description: DESCRIPTION,
      url: PAGE_URL,
      mainEntityOfPage: PAGE_URL,
      inLanguage: "en",
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: "What is a clipping agency", item: PAGE_URL },
      ],
    },
  ],
};

/** [question, clipper network, editing service] */
const MODELS: [string, string, string][] = [
  ["Who makes the clips", "Many independent clippers, each cutting their own", "One editor or a small team working on your show"],
  ["Where clips are posted", "On the clippers' own accounts", "On your accounts (you post, or they post for you)"],
  ["What you pay for", "Views, usually per 1,000, plus a management fee", "Finished clips, per clip or per month"],
  ["What you get", "Reach across many accounts during a campaign", "A library of clips on channels you own"],
  ["Control over each clip", "A brief and an approval step, across many people", "Direct: you review and request changes"],
  ["Best for", "Launches, consumer brands, artists, streamers", "Shows building their own audience, including B2B"],
];

/** [situation, what usually fits] */
const CHECKLIST: [string, string][] = [
  [
    "You have a few hours every episode and someone who knows your buyer",
    "Do it yourself, or with an AI clipping tool to speed up the first cut.",
  ],
  [
    "You want many clips fast and someone can review them",
    "An AI clipping tool. Budget time to fix captions, framing and weak picks.",
  ],
  [
    "You publish now and then and want to test clips cheaply",
    "A freelancer or a service with a one-off trial. Give a clear brief.",
  ],
  [
    "You publish every week and nobody has time to pick moments",
    "A done-for-you editing service, on a monthly plan.",
  ],
  [
    "You have a launch, a big budget and want reach fast, on many accounts",
    "A managed clipping agency or clipper network, paid on views.",
  ],
  [
    "You sell to a narrow B2B audience and want leads, not just views",
    "A service where a person picks moments for your buyer, posted on your own channels.",
  ],
];

const FAQ: [string, string][] = [
  [
    "Is Clipmate Studio a clipping agency?",
    "Not in the clipper-network sense. We do not pay strangers to post your clips on their accounts. We are a done-for-you editing service: an editor picks the moments and delivers finished shorts for your own channels.",
  ],
  [
    "Is it allowed to pay people to post clips of my show?",
    "You can pay for clips of content you own. Each platform has its own rules on paid promotion and disclosure, so check them, and make sure the agency asks clippers to follow them.",
  ],
  [
    "Can I run a clipper campaign myself?",
    "Yes. Open marketplaces let you post a brief and a rate per 1,000 views and review the clips yourself. You save the management fee and take on the vetting and review work.",
  ],
  [
    "Do clipping agencies help B2B companies?",
    "They can raise awareness. For a narrow buyer, clips spread across accounts with general audiences often reach the wrong people. Clips on your own channels, picked for your buyer, tend to fit B2B better.",
  ],
];

export default function WhatIsAClippingAgency() {
  return (
    <>
      <JsonLd data={schema} />
      <Nav />
      <main>
        <header className="hero">
          <HeroBackground />
          <div className="wrap hero-inner">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/blog">Blog</Link>{" "}
              <span aria-hidden="true">/</span> <span>What is a clipping agency</span>
            </nav>
            <h1>
              What is a clipping agency,
              <br />
              <span className="hl">and do you need one?</span>
            </h1>
            <p className="lead">
              The phrase covers three different businesses. Here is how each one works, who it suits, and a simple
              way to decide between doing it yourself, a tool, a freelancer or an agency.
            </p>
            <p className="article-meta">
              By the {SITE_NAME} team · <time dateTime={PUBLISHED}>December 12, 2026</time>
            </p>
          </div>
        </header>

        <section style={{ paddingTop: 0 }}>
          <article className="wrap article">
            <div className="article-tldr">
              <p className="eyebrow">The short version</p>
              <p>
                Today a clipping agency usually means a company that pays a network of clippers to cut and post short
                clips of your content on their own accounts, priced on views. That is different from an editing
                service that makes clips for your channels. You need an agency for reach during a campaign. You need
                an editing service to build your own audience.
              </p>
            </div>

            <h2>Three things people mean by &ldquo;clipping agency&rdquo;</h2>
            <p>
              <strong>1. A clipper network.</strong> This is the most common meaning today. The agency
              writes a brief, recruits independent clippers, approves their clips and pays them based on views. The
              clips go out on the clippers&rsquo; own TikTok, Shorts and Reels accounts.
            </p>
            <p>
              <strong>2. A done-for-you editing service.</strong> Some companies that cut clips for a single show
              also call themselves clipping agencies. They deliver finished clips for your accounts and charge per
              clip or per month. {SITE_NAME} is this kind.
            </p>
            <p>
              <strong>3. A press clipping service.</strong> The original meaning. These businesses track mentions
              of a client in newspapers and other media and send copies, which is why the industry is now usually
              called{" "}
              <a href="https://en.wikipedia.org/wiki/Media_monitoring_service" target="_blank" rel="noopener">
                media monitoring
              </a>
              . If that is what you are looking for, this article is not about it.
            </p>

            <h2>How the clipper-network model works</h2>
            <ol className="article-steps">
              <li>
                <strong>You supply the long video</strong> and a brief: what to clip, what to avoid, any required
                text or link.
              </li>
              <li>
                <strong>The agency recruits clippers</strong> from its own network, a community server or a
                marketplace.
              </li>
              <li>
                <strong>Clippers cut and post</strong> on their own accounts, then submit the links.
              </li>
              <li>
                <strong>The agency approves clips</strong> that follow the brief and tracks views.
              </li>
              <li>
                <strong>Clippers get paid on results</strong>, most often per 1,000 views, with a minimum and a cap
                per clip.
              </li>
            </ol>
            <p>
              On cost, the clipping marketplace Content Rewards{" "}
              <a href="https://contentrewards.com/articles/what-is-a-clipping-agency" target="_blank" rel="noopener nofollow">
                puts managed campaigns at about $2,000 to $15,000 to start
              </a>{" "}
              (as of {CHECKED}), and notes that many agencies only quote after a call. Treat that as one
              vendor&rsquo;s reading of the market, not a price list.
            </p>

            <h2>Clipper network vs editing service</h2>
            <p>The two models are often sold under the same name. They solve different problems.</p>
          </article>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap" style={{ maxWidth: 900 }}>
            <div className="plan-table-wrap" style={{ marginTop: 24 }}>
              <table className="plan-table compare-table">
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Question</span></th>
                    <th scope="col">Clipper network<small>Pays clippers on views</small></th>
                    <th scope="col">Editing service<small>Makes clips for your channels</small></th>
                  </tr>
                </thead>
                <tbody>
                  {MODELS.map(([label, network, service]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{network}</td>
                      <td>{service}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <article className="wrap article">
            <h2>What clipper networks are good at, and where they fall short</h2>
            <p>
              A clipper network can put your content in front of many people quickly, because each clipper brings
              their own audience. Paying on views also means you pay for what got seen, which makes it feel close to
              buying ads.
            </p>
            <p>
              The trade-offs are real, though. The views build other people&rsquo;s accounts, not yours. You control a
              brief, not each edit. And clippers are paid for views, so they tend to pick moments that travel well
              with a general audience. For a consumer brand or a launch, that is the point. For a B2B show selling to
              a few thousand possible buyers, most of those views may come from people who will never buy.
            </p>

            <h2>Do you need one? A decision checklist</h2>
            <p>Find the line that sounds most like you.</p>
            <ul className="checks">
              {CHECKLIST.map(([situation, fit]) => (
                <li key={situation}>
                  <strong>{situation}:</strong> {fit}
                </li>
              ))}
            </ul>
            <p>
              Two questions settle most cases. First, do you want views on other accounts, or an audience on your
              own? Second, who on your team has time to pick moments every week? If the answers are &ldquo;my
              own&rdquo; and &ldquo;nobody&rdquo;, you want an editing service, not a clipper network.
            </p>

            <h2>Comparing your options</h2>
            <p>
              If an editing service sounds right, our{" "}
              <Link href="/blog/podcast-clipping-services-compared">podcast clipping services comparison</Link> puts
              five options side by side from their own sites. If you are weighing software, read{" "}
              <Link href="/ai-clipper-vs-human-editor">AI clipper vs human editor</Link>. And for which moments to
              clip once you have chosen, see{" "}
              <Link href="/podcast-clips-for-lead-generation">podcast clips for lead generation</Link>.
            </p>
            <p>
              {SITE_NAME} is a done-for-you editing service for founders and B2B podcasts. An editor picks the
              moments your buyers care about and delivers finished shorts for your channels. {DELIVERY_CLIPS} See{" "}
              <Link href="/podcast-clipping-service">how the service works</Link> or{" "}
              <Link href="/pricing">our plans</Link>.
            </p>
          </article>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">FAQ</p>
            <h2>Common <span className="hl">questions</span></h2>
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
              Want clips for
              <br />
              <span className="hl">your own channels?</span>
            </h2>
            <p className="lead">
              Try one clip from your episode for ${LOWEST_PRICE}. {REFUND_POLICY}
            </p>
            <div className="hero-ctas">
              <Link href="/pricing" className="btn btn-primary btn-lg">See plans</Link>
              <a href="/#call" className="btn btn-ghost btn-lg">Book a call</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
