import { Nav, Footer } from "@/components/Nav";
import { Meter } from "@/components/Meter";
import { CalEmbed } from "@/components/CalEmbed";
import { Founders } from "@/components/Founders";
import { CaseStudy } from "@/components/CaseStudy";
import { Testimonial } from "@/components/Testimonial";
import { QUOTES } from "@/lib/testimonials";
import { PlatformLogos } from "@/components/PlatformLogos";
import {
  BrandSwatches, CaptionDemo, DeliveryRing, EditorTimeline, HeroBackground,
  MockBooking, MockCheckout, MockInbox, Phones, RefundStat, StatusList, Waveform,
} from "@/components/Visuals";
import { LOWEST_PRICE, PLANS } from "@/lib/config";
import { getSpots } from "@/lib/spots";

// Re-check the spot count at most once a minute.
export const revalidate = 60;

const FAQ: [string, string][] = [
  ["Is this a subscription?", "No. You pay once per plan through Gumroad. No recurring charges, no hidden fees, nothing to cancel."],
  ["Why are the prices this low, and why only 20 spots?", "We're a small team launching Clipmate. Founding prices apply to our first 20 orders, and every one of them gets founder-level attention. In return, we ask for honest feedback. When the spots are gone, prices go back to regular."],
  ["Which plan should I pick?", "Starter if you want to test us with one clip. Growth if you want the best value: three different shots at going viral from one video. Pro if you also want the full episode edited and ready to publish, with a custom thumbnail."],
  ["What if I don't like the result?", "Tell us within 7 days of delivery and we'll refund the full amount through Gumroad. No forms, no awkward calls."],
  ["Do I need to pick the moments?", "No. Your editor watches the whole video and picks the moments most likely to stop the scroll. Got favorites? Add them in the notes."],
  ["How fast will I get my videos?", "Starter and Growth: within 3 business days after we receive your video. Pro: within 5 business days. You'll get a download link by email."],
  ["Who edits my video?", "A real, experienced human editor. Not an AI tool. We review every edit before it reaches you."],
  ["What can I send?", "Podcasts, interviews, talking-head videos, webinars or livestreams. Up to 60 minutes of raw footage."],
  ["Can I ask for changes?", "Yes. Starter and Growth include one round of revisions, Pro includes two. Just reply to the delivery email."],
];

export default async function Home() {
  const spots = await getSpots();
  const soldOut = spots.left === 0;

  return (
    <>
      <Nav />

      {/* ================= HERO ================= */}
      <header className="hero">
        <HeroBackground />
        <div className="wrap hero-inner">
          <div className="pill">
            <span className="pill-tag">From ${LOWEST_PRICE}</span>
            <span className="live-dot" />
            <span><b>{spots.left}</b> of {spots.total} founding spots left</span>
          </div>
          <h1>
            We turn your content
            <br />
            into <span className="hl">viral videos.</span>
          </h1>
          <p className="lead">
            Send us your podcast, interview or long video. A real editor finds the moments worth sharing and cuts
            them into scroll-stopping shorts. Delivered in 3 business days, or your money back.
          </p>
          <div className="hero-ctas">
            <a href="#offer" className="btn btn-primary btn-lg">See plans from ${LOWEST_PRICE}</a>
            <a href="#call" className="btn btn-ghost btn-lg">Talk to a founder</a>
          </div>
          <Testimonial quote={QUOTES.hero} variant="inline" />

          <div className="hero-cards">
            <article className="glass hero-card">
              <div className="visual"><Phones /></div>
              <div className="body">
                <h3>Viral shorts</h3>
                <p>Your strongest moments, cut vertical, with a hook in the first second and captions that keep people watching.</p>
              </div>
            </article>
            <article className="glass hero-card">
              <div className="visual"><Waveform /></div>
              <div className="body">
                <h3>Full episode edit</h3>
                <p>Every um, long pause and stumble gone. Clean audio, your intro, ready to publish.</p>
              </div>
            </article>
            <article className="glass hero-card">
              <div className="visual"><StatusList /></div>
              <div className="body">
                <h3>3-day delivery</h3>
                <p>Order today, download in 3 business days. No chasing, no dashboards, no excuses.</p>
              </div>
            </article>
          </div>

          <div className="platforms">
            <p>Made for the platforms you already post on</p>
            <PlatformLogos />
          </div>
        </div>
      </header>

      {/* ================= BENTO ================= */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>
                Not an AI clipper.
                <br />
                <span className="soft">A real editor with a</span> 3-day promise.
              </h2>
              <p className="lead">AI tools guess. Freelancers ghost. We do neither.</p>
            </div>
            <a href="#offer" className="btn btn-primary">See plans</a>
          </div>
          <div className="bento">
            <article className="bento-card span-2">
              <div className="visual"><EditorTimeline /></div>
              <div className="body">
                <h3>A human editor on every video</h3>
                <p>Someone who actually watches the whole thing and finds the moment your audience will share.</p>
              </div>
            </article>
            <article className="bento-card">
              <div className="visual"><DeliveryRing /></div>
              <div className="body">
                <h3>Done in 3 business days</h3>
                <p>A clear deadline we hold ourselves to. You&apos;ll never have to ask &ldquo;any update?&rdquo;</p>
              </div>
            </article>
            <article className="bento-card">
              <div className="visual"><CaptionDemo /></div>
              <div className="body">
                <h3>Hooks and captions that hold</h3>
                <p>A strong first second, word-perfect captions, and pacing built to keep people watching.</p>
              </div>
            </article>
            <article className="bento-card">
              <div className="visual"><BrandSwatches /></div>
              <div className="body">
                <h3>Your brand, every frame</h3>
                <p>Your colors, fonts and intro, applied consistently. Not a generic template.</p>
              </div>
            </article>
            <article className="bento-card">
              <div className="visual"><RefundStat /></div>
              <div className="body">
                <h3>Love it, or it&apos;s free</h3>
                <p>Not proud to post it? Full refund within 7 days of delivery.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <CaseStudy />

      {/* ================= PLANS ================= */}
      <section id="offer" style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">Founding prices · first {spots.total} orders only</p>
          <h2>
            Pick one. Pay once.
            <br />
            <span className="hl">Go viral.</span>
          </h2>
          <p className="lead">
            Same editors, same quality on every plan. Founding prices end after {spots.total} orders.
          </p>
          <Meter taken={spots.taken} total={spots.total} />
        </div>
        <div className="wrap offer-grid plans">
          {PLANS.map((plan) => (
            <article key={plan.id} className={`offer${plan.popular ? " featured" : ""}`}>
              {plan.popular && <span className="tag">Most popular</span>}
              <h3>{plan.name}</h3>
              <p>{plan.pitch}</p>
              <div className="price">
                <span className="now">${plan.price}</span>
                <span className="was">${plan.regular}</span>
                <span className="save">one-time</span>
              </div>
              <ul className="checks">
                {plan.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              {soldOut ? (
                <span className="btn btn-primary" aria-disabled="true" style={{ opacity: 0.5 }}>Founding spots sold out</span>
              ) : (
                <a href={plan.checkout} className={`btn ${plan.popular ? "btn-primary" : "btn-ghost"}`}>
                  {plan.cta} · ${plan.price}
                </a>
              )}
            </article>
          ))}
        </div>
        <p className="center form-note" style={{ marginTop: 20 }}>
          Secure checkout by Gumroad. Card, Apple Pay or PayPal. After paying, you&apos;ll get a link to send us your video.
        </p>
        <div className="wrap" style={{ maxWidth: 760, marginTop: 36 }}>
          <Testimonial quote={QUOTES.plans} />
        </div>
      </section>

      {/* ================= COMPARE ================= */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">Your content. Our editing.</p>
          <h2>
            Skip the AI slop <span className="soft">and the hiring process.</span>
          </h2>
        </div>
        <div className="wrap compare">
          <div className="col">
            <h3>AI clippers</h3>
            <ul><li>Generic, robotic edits</li><li>Random moments, missed context</li><li>You still fix everything</li><li>Looks like everyone else</li></ul>
          </div>
          <div className="col us">
            <h3>Clipmate</h3>
            <ul><li>A real editor who gets your content</li><li>Just send a link. That&apos;s it.</li><li>Made to go viral, on brand</li><li>In your inbox in 3 business days</li></ul>
          </div>
          <div className="col">
            <h3>Freelance editor</h3>
            <ul><li>Re-explain your brand every time</li><li>Chase files and deadlines</li><li>Screen strangers for weeks</li><li>Start over when they disappear</li></ul>
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section id="process" style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">How it works</p>
          <h2>
            From raw recording to
            <br />
            <span className="hl">ready-to-post</span> in 4 steps.
          </h2>
          <p className="lead">No onboarding calls. No dashboards. No back-and-forth.</p>
        </div>
        <div className="wrap process">
          <div className="p-step" data-n="1">
            <div className="p-text">
              <span className="num">01</span>
              <h3>Pick a plan, pay once</h3>
              <p>Starter, Growth or Pro. Secure checkout on Gumroad, no subscription.</p>
              <ul><li>Card, Apple Pay or PayPal</li><li>Instant receipt</li><li>Refund guarantee included</li></ul>
            </div>
            <div className="p-visual"><MockCheckout /></div>
          </div>
          <div className="p-step" data-n="2">
            <div className="p-text">
              <span className="num">02</span>
              <h3>Send us your video</h3>
              <p>Your receipt has a link. Open it and share your video in 2 minutes.</p>
              <ul><li>Paste your video link</li><li>Tell us about your show</li><li>Add style notes (optional)</li></ul>
            </div>
            <div className="p-visual"><MockBooking /></div>
          </div>
          <div className="p-step" data-n="3">
            <div className="p-text">
              <span className="num">03</span>
              <h3>Your editor gets to work</h3>
              <p>A real editor finds the moments, cuts the hooks, adds captions and brands every frame. We review every edit before it ships.</p>
              <ul><li>Best moments selected</li><li>Hooks, captions and branding</li><li>Quality check by a founder</li></ul>
            </div>
            <div className="p-visual"><EditorTimeline /></div>
          </div>
          <div className="p-step" data-n="4">
            <div className="p-text">
              <span className="num">04</span>
              <h3>Delivered, ready to post</h3>
              <p>A download link lands in your inbox. Post it, or ask for changes.</p>
              <ul><li>Ready-to-post files</li><li>Revisions included</li><li>Love it, or get a refund</li></ul>
            </div>
            <div className="p-visual"><MockInbox /></div>
          </div>
        </div>
      </section>

      {/* ================= WHY 20 + GUARANTEE ================= */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap duo">
          <div className="duo-card">
            <h3>Why only {spots.total} spots?</h3>
            <p>
              Every founding order gets founder-level attention, and {spots.total} is how many we can do brilliantly
              at these prices. When they&apos;re gone, prices go back to regular. <b>{spots.left} left right now.</b>
            </p>
          </div>
          <div className="duo-card accent">
            <h3>The love-it guarantee</h3>
            <p>
              If you&apos;re not proud to post it, tell us within 7 days of delivery and we&apos;ll refund every cent.
              You take zero risk. We take all of it.
            </p>
          </div>
        </div>
      </section>

      {/* ================= BOOK A CALL ================= */}
      <section id="call">
        <div className="wrap center">
          <p className="eyebrow">Let&apos;s talk content</p>
          <h2>
            A good partnership starts with
            <br />
            <span className="hl">a conversation.</span>
          </h2>
          <p className="lead">Not sure which plan fits? Grab 30 minutes with a founder. No pitch, just honest advice on your content.</p>
          <div className="glass call-card">
            <CalEmbed />
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">You&apos;ve already got the good stuff</p>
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
            Your next viral video
            <br />
            <span className="hl">is already recorded.</span>
          </h2>
          <p className="lead">
            {spots.left} founding spots left, from ${LOWEST_PRICE}. Claim yours before they&apos;re gone.
          </p>
          <Testimonial quote={QUOTES.final} variant="inline" />
          <div className="hero-ctas">
            <a href="#offer" className="btn btn-primary btn-lg">See plans</a>
            <a href="#call" className="btn btn-ghost btn-lg">Book a call</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
