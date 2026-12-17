import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { CalEmbed } from "@/components/CalEmbed";
import { Founders } from "@/components/Founders";
import { CaseStudy } from "@/components/CaseStudy";
import { LiteYouTube } from "@/components/LiteYouTube";
import { RecentWork } from "@/components/RecentWork";
import { Testimonials } from "@/components/Testimonials";
import { PlatformLogos } from "@/components/PlatformLogos";
import {
  BrandSwatches, CaptionDemo, DeliveryChecklist, DeliveryRing, EditorTimeline, HeroBackground,
  SocialPost, MockBooking, Phones, PlanList, RefundStat, Waveform,
} from "@/components/Visuals";
import {
  CAL_URL, CANCEL_POLICY, DELIVERY_CLIPS, DELIVERY_FULL_EPISODE, FULL_EPISODE_EDIT, INTRO_VIDEO, LOWEST_PRICE, PLANS,
  PRICES, REFUND_POLICY, REQUEST_DEFINITION, SITE_URL, SUBHEADLINE, UNLIMITED_POLICY,
} from "@/lib/config";
import { PlanButton, GumroadScript } from "@/components/PlanButton";
import { JsonLd } from "@/components/JsonLd";

// Only the Pilot price is in the offer: Growth and Scale prices are not final yet.
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/#service`,
  name: "Clipmate Studio podcast clips",
  serviceType: "Podcast-to-short-video clip editing",
  description: SUBHEADLINE,
  url: `${SITE_URL}/`,
  provider: { "@id": `${SITE_URL}/#organization` },
  audience: { "@type": "Audience", audienceType: "Founders, SaaS companies and B2B or marketing podcasts" },
  offers: {
    "@type": "Offer",
    name: "Pilot: 1 vertical short",
    price: String(PRICES.pilot),
    priceCurrency: "USD",
    url: `${SITE_URL}/#offer`,
  },
};

const videoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": `${SITE_URL}/#intro-video`,
  name: INTRO_VIDEO.title,
  description: "Salar from Clipmate Studio explains how one podcast episode becomes short clips for YouTube Shorts, TikTok and Instagram Reels.",
  thumbnailUrl: `https://i.ytimg.com/vi/${INTRO_VIDEO.id}/maxresdefault.jpg`,
  uploadDate: INTRO_VIDEO.uploadDate,
  duration: INTRO_VIDEO.duration,
  embedUrl: `https://www.youtube.com/embed/${INTRO_VIDEO.id}`,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const FAQ: [string, string][] = [
  ["Who is Clipmate Studio for?", "Founders, SaaS companies and business or marketing podcasts, usually with 1k to 50k subscribers, who use their show to win customers. If your audience watches YouTube Shorts, TikTok or Instagram Reels, you're in the right place."],
  ["Is this a subscription?", "Pilot is a one-time payment. Growth and Scale are monthly memberships billed through Gumroad. Cancel anytime from your receipt email or Gumroad library. Your plan stays active until the end of the paid month."],
  ["How fast will I get my clips?", `${DELIVERY_CLIPS} ${DELIVERY_FULL_EPISODE} The clock starts when we have your episode.`],
  ["What does unlimited mean?", `Growth and Scale have no monthly cap. ${UNLIMITED_POLICY} ${REQUEST_DEFINITION}`],
  ["What is a full episode edit?", `Included in Scale. ${FULL_EPISODE_EDIT} ${DELIVERY_FULL_EPISODE}`],
  ["Do I need to pick the moments?", "No. Your editor watches the whole episode and picks the moments your buyers care about: a clear opinion, a sharp story, a useful number. Got favorites? Add them in the notes."],
  ["Who edits my video?", "A real, experienced human editor. Not an AI tool. We review every clip before it reaches you."],
  ["What can I send?", "Podcast episodes, interviews, webinars and talking-head videos. A Google Drive, Dropbox or YouTube link is all we need."],
  ["Can I ask for changes?", "Yes. Every short includes two revision rounds. Just reply to the delivery email."],
  ["What if I'm not happy?", REFUND_POLICY],
];

export default function Home() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={videoSchema} />
      <Nav />

      <main>
      {/* ================= HERO ================= */}
      <header className="hero">
        <HeroBackground />
        <div className="wrap hero-inner">
          <div className="pill">
            <span className="pill-tag">B2B</span>
            <span>For founders and B2B podcasts</span>
          </div>
          <h1>
            Turn your podcast into clips
            <br />
            that <span className="hl">bring in leads.</span>
          </h1>
          <p className="lead">{SUBHEADLINE}</p>
          <div className="hero-ctas">
            <a href="#offer" className="btn btn-primary btn-lg">See plans from ${LOWEST_PRICE}</a>
            <a href="#call" className="btn btn-ghost btn-lg">Book a call</a>
          </div>
          <p className="hero-note">{DELIVERY_CLIPS} {REFUND_POLICY}</p>

          <div className="platforms">
            <p>Cut for the platforms your buyers use</p>
            <PlatformLogos />
          </div>
        </div>
      </header>

      {/* ================= INTRO VIDEO ================= */}
      <section id="video" style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">Watch</p>
          <h2>
            How it works, <span className="hl">in 70 seconds.</span>
          </h2>
        </div>
        <div className="wrap intro-video">
          <LiteYouTube video={{ id: INTRO_VIDEO.id, title: INTRO_VIDEO.title, hd: true }} />
        </div>
      </section>

      <RecentWork />

      {/* ================= WHO IT'S FOR ================= */}
      <section id="audience">
        <div className="wrap center">
          <p className="eyebrow">Who it&apos;s for</p>
          <h2>
            Built for podcasts that
            <br />
            <span className="hl">sell something.</span>
          </h2>
          <p className="lead">
            You record good conversations. Your buyers scroll short videos. We turn one into the other.
          </p>
        </div>
        <div className="wrap hero-cards">
          <article className="glass hero-card">
            <div className="visual"><SocialPost /></div>
            <div className="body">
              <h3>Founders</h3>
              <p>Show up on YouTube Shorts, TikTok and Instagram every week without recording more. Your best answers become clips your buyers stop for.</p>
            </div>
          </article>
          <article className="glass hero-card">
            <div className="visual"><Waveform /></div>
            <div className="body">
              <h3>B2B podcast hosts</h3>
              <p>For shows with 1k to 50k subscribers. Each episode becomes a set of clips that bring new listeners and new leads.</p>
            </div>
          </article>
          <article className="glass hero-card">
            <div className="visual"><Phones /></div>
            <div className="body">
              <h3>SaaS marketing teams</h3>
              <p>A steady flow of on-brand vertical clips for YouTube, TikTok and Instagram, without hiring an editor or chasing freelancers.</p>
            </div>
          </article>
        </div>
      </section>

      {/* ================= JUDGMENT ================= */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>
                AI finds the loud moments.
                <br />
                <span className="soft">We find the moments</span> that sell.
              </h2>
              <p className="lead">Clipping tools cut on volume and laughter. A buyer cares about a clear point of view.</p>
            </div>
            <a href="#offer" className="btn btn-primary">See plans</a>
          </div>
          <div className="bento">
            <article className="bento-card span-2">
              <div className="visual"><EditorTimeline /></div>
              <div className="body">
                <h3>An editor who knows your buyer</h3>
                <p>We watch the full episode and pick the moments that answer a real question your customers have.</p>
              </div>
            </article>
            <article className="bento-card">
              <div className="visual"><DeliveryRing /></div>
              <div className="body">
                <h3>First clips in 3 business days</h3>
                <p>A clear deadline we hold ourselves to. You never have to ask for an update.</p>
              </div>
            </article>
            <article className="bento-card">
              <div className="visual"><CaptionDemo /></div>
              <div className="body">
                <h3>Hooks and captions that hold</h3>
                <p>A strong first second and word-perfect captions, because most people watch on mute.</p>
              </div>
            </article>
            <article className="bento-card">
              <div className="visual"><BrandSwatches /></div>
              <div className="body">
                <h3>Your brand, every frame</h3>
                <p>Your colors, fonts and logo on every clip. Consistent from the first post to the fiftieth.</p>
              </div>
            </article>
            <article className="bento-card">
              <div className="visual"><RefundStat /></div>
              <div className="body">
                <h3>No risk to try</h3>
                <p>Start with one ${LOWEST_PRICE} clip before you commit to a monthly plan.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <CaseStudy />

      {/* ================= PLANS ================= */}
      <section id="offer" style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">Plans</p>
          <h2>
            Start with one clip.
            <br />
            <span className="hl">Scale when it works.</span>
          </h2>
          <p className="lead">Same editors and quality on every plan. {CANCEL_POLICY} <Link href="/pricing">Compare plans in detail</Link>.</p>
        </div>
        <div className="wrap offer-grid plans">
          {PLANS.map((plan) => (
            <article key={plan.id} className={`offer${plan.popular ? " featured" : ""}`}>
              {plan.popular && <span className="tag">Recommended</span>}
              <h3>{plan.name}</h3>
              <p>{plan.pitch}</p>
              <div className="price">
                <span className="now">${plan.price}</span>
                <span className="save">{plan.billing}</span>
              </div>
              <ul className="checks">
                {plan.features.map((f) => <li key={f} className={f.endsWith(":") ? "lead-in" : undefined}>{f}</li>)}
              </ul>
              <PlanButton checkout={plan.checkout} cta={plan.cta} popular={plan.popular} />
              {plan.billing === "per month" ? (
                <a href="#call" className="plan-call">Questions first? Book a call</a>
              ) : (
                <span className="plan-call" aria-hidden="true" />
              )}
            </article>
          ))}
        </div>
        <p className="center form-note" style={{ marginTop: 20 }}>
          Secure checkout by Gumroad. After paying, you&apos;ll get a link to send us your episode.
        </p>
        <GumroadScript />
      </section>

      {/* ================= COMPARE ================= */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">Judgment, not volume</p>
          <h2>
            Skip the AI clippers <span className="soft">and the hiring process.</span>
          </h2>
        </div>
        <div className="wrap compare">
          <div className="col">
            <h3>AI clippers</h3>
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
      </section>

      <p className="center form-note" style={{ marginTop: -64, marginBottom: 64 }}>
        <Link href="/podcast-clipping-service">How our podcast clipping service works</Link>
        {" · "}
        <Link href="/compare/opus-clip-alternative">Clipmate Studio vs Opus Clip</Link>
        {" · "}
        <Link href="/ai-clipper-vs-human-editor">AI clipper vs human editor</Link>
        {" · "}
        <Link href="/podcast-clips-for-lead-generation">Podcast clips for lead generation</Link>
      </p>

      {/* ================= PROCESS ================= */}
      <section id="process" style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">How it works</p>
          <h2>
            From episode to
            <br />
            <span className="hl">ready-to-post</span> in 4 steps.
          </h2>
          <p className="lead">No dashboards. No long onboarding. Just send the episode.</p>
        </div>
        <div className="wrap process">
          <div className="p-step" data-n="1">
            <div className="p-text">
              <span className="num">01</span>
              <h3>Pick a plan</h3>
              <p>Pick a plan and pay on Gumroad. Card, Apple Pay or PayPal. Monthly plans renew automatically and you can cancel anytime from your Gumroad receipt.</p>
              <ul><li>Pilot: one clip, one payment</li><li>Growth and Scale: monthly</li><li>Instant receipt with your next step</li></ul>
            </div>
            <div className="p-visual"><PlanList /></div>
          </div>
          <div className="p-step" data-n="2">
            <div className="p-text">
              <span className="num">02</span>
              <h3>Send us your episode</h3>
              <p>Your receipt has a link. Paste your episode link and tell us who your buyer is.</p>
              <ul><li>Drive, Dropbox or YouTube link</li><li>Who you sell to</li><li>Style notes (optional)</li></ul>
            </div>
            <div className="p-visual"><MockBooking /></div>
          </div>
          <div className="p-step" data-n="3">
            <div className="p-text">
              <span className="num">03</span>
              <h3>Your editor gets to work</h3>
              <p>A real editor picks the moments, cuts the hooks, adds captions and brands every frame. We review every clip before it ships.</p>
              <ul><li>Moments picked for your buyer</li><li>Hooks, captions and branding</li><li>Quality check by a founder</li></ul>
            </div>
            <div className="p-visual"><EditorTimeline /></div>
          </div>
          <div className="p-step" data-n="4">
            <div className="p-text">
              <span className="num">04</span>
              <h3>Delivered, ready to post</h3>
              <p>{DELIVERY_CLIPS} {DELIVERY_FULL_EPISODE}</p>
              <ul><li>Ready-to-post files</li><li>2 revision rounds per short</li><li>Delivered by email</li></ul>
            </div>
            <div className="p-visual"><DeliveryChecklist /></div>
          </div>
        </div>
      </section>

      {/* ================= GUARANTEE ================= */}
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

      <Testimonials />

      {/* ================= BOOK A CALL ================= */}
      <section id="call">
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

      {/* ================= FAQ ================= */}
      <section id="faq" style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">FAQ</p>
          <h2>
            Have some <span className="hl">questions?</span>
          </h2>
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

      <Founders />

      {/* ================= FINAL CTA ================= */}
      <section className="final">
        <div className="hero-bg" aria-hidden="true">
          <span className="blob b1" style={{ top: "auto", bottom: -260 }} />
          <span className="blob b2" style={{ top: "auto", bottom: -200 }} />
        </div>
        <div className="wrap" style={{ position: "relative" }}>
          <h2>
            Your best sales pitch
            <br />
            <span className="hl">is already recorded.</span>
          </h2>
          <p className="lead">Send us one episode. Start with a single clip for ${LOWEST_PRICE}.</p>
          <div className="hero-ctas">
            <a href="#offer" className="btn btn-primary btn-lg">See plans</a>
            <a href="#call" className="btn btn-ghost btn-lg">Book a call</a>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </>
  );
}
