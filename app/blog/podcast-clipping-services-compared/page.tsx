import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Nav, Footer } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";
import { HeroBackground } from "@/components/Visuals";
import { DELIVERY_CLIPS, LOWEST_PRICE, PRICES, REFUND_POLICY, SITE_NAME, SITE_URL } from "@/lib/config";

const PATH = "/blog/podcast-clipping-services-compared";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "Podcast Clipping Services Compared: Editors, Prices, Speed";
const DESCRIPTION =
  "Five podcast clipping options side by side, from each one's own site: who picks moments, how pricing works, how fast clips arrive and what revisions you get.";
const PUBLISHED = "2026-12-12";
const MODIFIED = "2026-12-12";
/** Competitor details were read from each official page on this date. Re-check before editing. */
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
      about: { "@id": `${SITE_URL}/#service` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: "Podcast clipping services compared", item: PAGE_URL },
      ],
    },
  ],
};

type Service = {
  name: string;
  kind: string;
  source: string;
  picks: string;
  pricing: string;
  speed: string;
  revisions: string;
};

/** Every competitor cell comes from the linked official page, read in December 2026. "Not stated" means the page does not say. */
const SERVICES: Service[] = [
  {
    name: SITE_NAME,
    kind: "Done-for-you service",
    source: "/pricing",
    picks: "A human editor, picking for your buyer",
    pricing: `$${PRICES.pilot} for one clip, then $${PRICES.growth}/mo or $${PRICES.scale}/mo for unlimited shorts, one request at a time`,
    speed: DELIVERY_CLIPS,
    revisions: "2 revision rounds per short",
  },
  {
    name: "Brevis",
    kind: "Done-for-you service",
    source: "https://brevisworks.com/",
    picks: "Says a person picks the moment; illustrations and some footage are AI-assisted",
    pricing: "$99 one-time for 5 clips; $249/mo for 12, $449/mo for 24, $749/mo for 40",
    speed: "Not stated for finished clips",
    revisions: "Not stated",
  },
  {
    name: "Ship Your Pod",
    kind: "Done-for-you subscription",
    source: "https://shipyourpod.com/",
    picks: "Not stated whether a person or software cuts the clips",
    pricing: "$59/mo for up to 32 Shorts; $149/mo for up to 180 Shorts; $39 for each hour past the first",
    speed: "Within a day; same day on Pro",
    revisions: "3 changes per episode on Starter; unlimited on Pro",
  },
  {
    name: "EditBuddy",
    kind: "Pay-per-order editing",
    source: "https://editbuddy.app/services",
    picks: "Professional editors using EditBuddy's own AI tools",
    pricing: "$15 per Short; $8 per bulk clip (5 minimum); $100 per podcast episode including 2 shorts",
    speed: "48 to 72 hours, depending on the order",
    revisions: "\"Free revisions\", no number given",
  },
  {
    name: "OpusClip",
    kind: "AI software you run",
    source: "https://www.opus.pro/pricing",
    picks: "AI, with a virality score on paid plans",
    pricing: "Free plan (watermark on animated captions); Starter $15/mo; Pro $29/mo; Business custom",
    speed: "Software runs on your upload; you review and export",
    revisions: "You edit the clips yourself",
  },
];

const QUESTIONS: [string, string][] = [
  ["Who picks the moments?", "A person who watched the episode, software, or a person checking what software found. All three exist, and many sites blur the line. Ask directly."],
  ["What does one finished clip cost you?", "Divide the monthly price by the clips you will really use, not the maximum. A plan with 180 clips is cheap per clip only if you post 180 clips."],
  ["What counts as a clip or a request?", "Length limits, teasers vs full shorts, and per-hour charges for long episodes change the real price."],
  ["How fast, and is that promised?", "Look for a stated turnaround. If the site only says how fast they reply to emails, ask how fast the clips arrive."],
  ["How many changes do you get?", "\"Free revisions\" with no number, a fixed number per episode, or none at all. Know before the first batch."],
  ["Who posts the clips, and where?", "Most services deliver files. Some post for you. Clips on your own channels build your audience; clips on other people's accounts do not."],
  ["Can you try it first?", "A paid trial or one-off clip is the cheapest way to see whether their picks match your buyer."],
  ["How do you leave?", "Month to month with self-serve cancellation is the norm. Avoid anything you cannot cancel without a call."],
];

const FAQ: [string, string][] = [
  [
    "What is a podcast clipping service?",
    "A service that turns a long podcast episode into short vertical videos for YouTube Shorts, TikTok, Instagram Reels and LinkedIn. Some use human editors, some use AI software, and some mix both.",
  ],
  [
    "Is an AI clipping tool cheaper than a service?",
    "Usually, yes, on price. The difference is your time: with a tool, someone on your team reviews, fixes and exports every clip. With a service you pay for finished clips.",
  ],
  [
    "How many clips should a B2B podcast post per episode?",
    "Fewer than most plans offer. A few strong clips that speak to your buyer beat a large batch of generic ones. Pick a number you can post consistently.",
  ],
  [
    "Why is this comparison on a clipping service's own site?",
    `Because we get asked. We are one of the five options, so weigh that. Every competitor detail comes from their own public page, read in ${CHECKED} and linked in the table, so you can check it yourself.`,
  ],
];

function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="noopener nofollow">
      {children}
    </a>
  );
}

export default function PodcastClippingServicesCompared() {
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
              <span aria-hidden="true">/</span> <span>Podcast clipping services compared</span>
            </nav>
            <h1>
              Podcast clipping services,
              <br />
              <span className="hl">compared.</span>
            </h1>
            <p className="lead">
              Five ways to get short clips from your podcast, side by side: who picks the moments, how you pay, how
              fast clips arrive and how many changes you get. Every detail comes from each one&rsquo;s own site.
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
                Podcast clipping options split into three groups: AI software you run yourself, high-volume
                subscriptions, and services where a person picks each moment. The cheapest per clip is rarely the
                cheapest per useful clip. Decide first who should pick the moments, then compare price.
              </p>
            </div>

            <h2>How we built this table</h2>
            <p>
              We read each provider&rsquo;s official pricing or service page in {CHECKED} and wrote down only what it
              says. Where a page does not answer a question, the table says &ldquo;Not stated&rdquo; rather than
              guessing. Prices change, so follow the link in each row before you buy.
            </p>
            <p>
              We picked one AI tool, one pay-per-order editor and three monthly services, because those are the
              choices most podcast teams weigh. It is not a full market list, and {SITE_NAME} is one of the five.
            </p>
          </article>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="plan-table-wrap">
              <table className="plan-table compare-table">
                <thead>
                  <tr>
                    <th scope="col">Service</th>
                    <th scope="col">Who picks the moments</th>
                    <th scope="col">Pricing (as published)</th>
                    <th scope="col">Turnaround</th>
                    <th scope="col">Revisions</th>
                  </tr>
                </thead>
                <tbody>
                  {SERVICES.map((s) => (
                    <tr key={s.name}>
                      <th scope="row">
                        <SourceLink href={s.source}>{s.name}</SourceLink>
                        <small style={{ display: "block", fontWeight: 400, color: "var(--muted)", marginTop: 4 }}>{s.kind}</small>
                      </th>
                      <td>{s.picks}</td>
                      <td>{s.pricing}</td>
                      <td>{s.speed}</td>
                      <td>{s.revisions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="center form-note" style={{ marginTop: 14 }}>
              Competitor details as of {CHECKED}, from the page linked in each row. Prices in USD, before tax.
            </p>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <article className="wrap article">
            <h2>What the table tells you</h2>
            <p>
              <strong>Volume and judgment pull in opposite directions.</strong> The plans that promise the most clips
              per dollar tend to say the least about who chooses them. The services that say a person picks each
              moment deliver fewer clips for more money. Neither is wrong. They are built for different goals.
            </p>
            <p>
              <strong>Turnaround is not always stated.</strong> Some pages promise a delivery time for finished
              clips; others only say how fast they reply. If speed matters to your posting schedule, ask before you
              pay.
            </p>
            <p>
              <strong>Revisions are vague.</strong> &ldquo;Free revisions&rdquo; with no number, a set number per
              episode, or nothing stated at all. The first batch from any provider usually needs some changes while
              they learn your show, so this matters more than it looks.
            </p>

            <h2>Which kind fits your show</h2>
            <p>
              <strong>AI software</strong> fits when someone on your team has a few hours each episode to review,
              fix and export clips, and you want many clips at low cost. Our{" "}
              <Link href="/ai-clipper-vs-human-editor">AI clipper vs human editor</Link> guide covers how these tools
              choose moments, and the <Link href="/compare/opus-clip-alternative">{SITE_NAME} vs Opus Clip</Link>{" "}
              page compares one tool with a service in more detail.
            </p>
            <p>
              <strong>High-volume subscriptions</strong> fit shows that want to post several times a day across
              platforms and care most about reach.
            </p>
            <p>
              <strong>Human-picked services</strong> fit B2B and founder-led shows, where the clip that wins a
              customer is often a quiet, clear answer to a buyer&rsquo;s question rather than the loudest moment. Our
              guide to <Link href="/podcast-clips-for-lead-generation">podcast clips for lead generation</Link>{" "}
              explains which moments those are.
            </p>
            <p>
              If you are not sure whether you need a service or a full agency, read{" "}
              <Link href="/blog/what-is-a-clipping-agency">what a clipping agency is</Link>. The word covers models
              that work very differently.
            </p>

            <h2>Eight questions to ask any clipping service</h2>
            <p>Use these on a sales call, or check them against the service&rsquo;s own pages before you sign up.</p>
            <ol className="article-steps">
              {QUESTIONS.map(([q, a]) => (
                <li key={q}>
                  <strong>{q}</strong> {a}
                </li>
              ))}
            </ol>

            <h2>Where {SITE_NAME} fits</h2>
            <p>
              We are a done-for-you service. A human editor watches your episode with your buyer in mind, picks the
              moments, and delivers finished vertical shorts with captions and your branding. {DELIVERY_CLIPS} You can
              start with one clip for ${LOWEST_PRICE}, and the monthly plans are unlimited, one request at a time. See{" "}
              <Link href="/pricing">pricing</Link> or how the{" "}
              <Link href="/podcast-clipping-service">podcast clipping service</Link> works.
            </p>
            <p>
              We are not the cheapest option per clip, and we will not be the right fit if you want dozens of clips a
              day. We are built for shows where a few well-picked clips matter more than many.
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
              Compare us on
              <br />
              <span className="hl">one real clip.</span>
            </h2>
            <p className="lead">
              Send one episode and tell us who you sell to. One clip costs ${LOWEST_PRICE}. {REFUND_POLICY}
            </p>
            <div className="hero-ctas">
              <Link href="/pricing" className="btn btn-primary btn-lg">See plans</Link>
              <a href="/#call" className="btn btn-ghost btn-lg">Book a call</a>
            </div>
            <p className="form-note" style={{ marginTop: 24 }}>
              Brevis, Ship Your Pod, EditBuddy and OpusClip are trademarks of their owners. {SITE_NAME} is not
              affiliated with or endorsed by any of them.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
