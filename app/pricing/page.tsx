import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { CalEmbed } from "@/components/CalEmbed";
import { JsonLd } from "@/components/JsonLd";
import { HeroBackground } from "@/components/Visuals";
import { PlanButton, GumroadScript } from "@/components/PlanButton";
import {
  CAL_URL, CANCEL_POLICY, DELIVERY_CLIPS, DELIVERY_FULL_EPISODE, LOWEST_PRICE, PLANS, PRICES, REFUND_POLICY,
  REQUEST_DEFINITION, SITE_NAME, SITE_URL, UNLIMITED_POLICY,
} from "@/lib/config";

const PATH = "/pricing";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "Pricing: Podcast Clips From $" + LOWEST_PRICE;
const DESCRIPTION =
  `Clipmate Studio pricing: one short for $${PRICES.pilot}, or unlimited shorts (one at a time) from $${PRICES.growth}/mo. Scale adds full episode edits. Human editor, no contracts.`;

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
        { "@type": "ListItem", position: 2, name: "Pricing", item: PAGE_URL },
      ],
    },
  ],
};

/** Line under each price. */
const PRICE_NOTE: Record<string, string> = {
  pilot: "Single clip, no subscription",
  growth: "Unlimited shorts, one at a time",
  scale: "Unlimited shorts and episode edits",
};

const ROWS: [string, string, string, string][] = [
  ["Vertical shorts (9:16)", "1", "Unlimited", "Unlimited"],
  ["Active requests at a time", "—", "1", "1"],
  ["Billing", "One-time", "Monthly", "Monthly"],
  ["Human editor picks the moments", "✓", "✓", "✓"],
  ["Captions and your branding", "✓", "✓", "✓"],
  ["B-roll", "—", "✓", "✓"],
  ["Revision rounds", "1", "1 per short", "1 per short"],
  ["Full episode edits (up to 60 min, 16:9)", "—", "—", "Unlimited"],
  ["We post to Shorts, TikTok and Reels", "—", "—", "✓"],
  ["Monthly performance report", "—", "—", "✓"],
  ["Delivery", "3 business days", "3 business days", "3 business days"],
];

const FAQ: [string, string][] = [
  ["How much does a podcast clip cost?", `A single edited short is $${PRICES.pilot} on the Pilot plan. Growth is $${PRICES.growth} a month for unlimited shorts, and Scale is $${PRICES.scale} a month and adds full episode edits and posting.`],
  ["What does unlimited mean?", `${UNLIMITED_POLICY} ${REQUEST_DEFINITION} There is no monthly cap. How many you get depends on how fast you approve each one.`],
  ["Why one request at a time?", "One editor works on your show with full attention, so every clip gets the same care. While one is being edited, you can line up as many as you like."],
  ["Is this a subscription?", "Pilot is a one-time payment. Growth and Scale are monthly memberships billed through Gumroad. Cancel anytime from your receipt email or Gumroad library. Your plan stays active until the end of the paid month."],
  ["How do I pay?", "Checkout is on Gumroad: card, Apple Pay or PayPal. After paying you get a link to send us your episode."],
  ["Can I try before I commit?", `Yes. Start with the Pilot: one clip from your own episode for $${PRICES.pilot}, no subscription.`],
  ["How fast is delivery?", `${DELIVERY_CLIPS} ${DELIVERY_FULL_EPISODE} The clock starts when we have your episode.`],
  ["What if I'm not happy?", REFUND_POLICY],
];

export default function Pricing() {
  return (
    <>
      <JsonLd data={schema} />
      <Nav />
      <main>
        <header className="hero">
          <HeroBackground />
          <div className="wrap hero-inner">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Pricing</span>
            </nav>
            <h1>
              Simple pricing for
              <br />
              <span className="hl">podcast clips.</span>
            </h1>
            <p className="lead">
              Every plan is edited by a real human editor. Start with one clip for ${LOWEST_PRICE}, then move to a monthly
              plan when it works. {CANCEL_POLICY}
            </p>
          </div>
        </header>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap offer-grid plans" style={{ marginTop: 0 }}>
            {PLANS.map((plan) => (
              <article key={plan.id} className={`offer${plan.popular ? " featured" : ""}`}>
                {plan.popular && <span className="tag">Recommended</span>}
                <h2 className="plan-name">{plan.name}</h2>
                <p>{plan.pitch}</p>
                <div className="price">
                  <span className="now">${plan.price}</span>
                  <span className="save">{plan.billing}</span>
                </div>
                <p className="per-short">{PRICE_NOTE[plan.id]}</p>
                <ul className="checks">
                  {plan.features.map((f) => <li key={f} className={f.endsWith(":") ? "lead-in" : undefined}>{f}</li>)}
                </ul>
                <PlanButton checkout={plan.checkout} cta={plan.cta} popular={plan.popular} />
              </article>
            ))}
          </div>
          <p className="center form-note" style={{ marginTop: 20 }}>
            Secure checkout by Gumroad. After paying, you&apos;ll get a link to send us your episode.
          </p>
          <GumroadScript />
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">Compare plans</p>
            <h2>What&apos;s in <span className="hl">each plan</span></h2>
          </div>
          <div className="wrap">
            <div className="plan-table-wrap">
              <table className="plan-table">
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Feature</span></th>
                    {PLANS.map((p) => (
                      <th key={p.id} scope="col">{p.name}<small>${p.price} {p.billing}</small></th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {cells.map((c, i) => <td key={i}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap duo">
            <div className="duo-card">
              <h3>No contracts</h3>
              <p>{CANCEL_POLICY} Start with the Pilot if you want to see our work on your own episode first.</p>
            </div>
            <div className="duo-card accent">
              <h3>Our guarantee</h3>
              <p>{REFUND_POLICY} Tell us by email and we refund through Gumroad. No forms, no awkward calls.</p>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">FAQ</p>
            <h2>Pricing <span className="hl">questions</span></h2>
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
          </p>
        </section>

        <section id="call" style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">Let&apos;s talk</p>
            <h2>
              Not sure which plan fits?
              <br />
              <span className="hl">Talk to a founder.</span>
            </h2>
            <p className="lead">30 minutes, no pitch. We&apos;ll look at your show and tell you which moments we&apos;d clip first.</p>
            <div className="glass call-card">
              <CalEmbed />
            </div>
            <p className="form-note" style={{ marginTop: 14 }}>
              <a href={CAL_URL} target="_blank" rel="noopener">Calendar not loading? Open the booking page</a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
