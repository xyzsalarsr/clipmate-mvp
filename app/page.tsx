import { Nav, Footer } from "@/components/Nav";
import { Meter } from "@/components/Meter";
import { CalEmbed } from "@/components/CalEmbed";
import { BookingForm, PackageProvider, PickButton, SummaryPackage } from "@/components/Booking";
import {
  BrandSwatches, CaptionDemo, Check, DeliveryRing, EditorTimeline, HeroBackground,
  MockBooking, MockCheckout, MockInbox, Phones, Shield, StatusList, Waveform,
} from "@/components/Visuals";
import { PRICE } from "@/lib/config";
import { getSpots } from "@/lib/spots";

// Re-check the spot count at most once a minute.
export const revalidate = 60;

const FAQ: [string, string][] = [
  ["Is this a subscription?", `No. You pay $${PRICE} once through Gumroad. No recurring charges, no hidden fees, nothing to cancel.`],
  ["Why so cheap, and why only 20 spots?", "We're a small team launching Clipmate. Every founding order gets founder-level attention, and 20 is how many we can do brilliantly at this price. In return, we ask for honest feedback. When the spots are gone, the price goes back up."],
  ["What if I don't like the result?", "Tell us within 7 days of delivery and we'll refund the full amount through Gumroad. No forms, no awkward calls."],
  ["Do I need to pick the moments for my shorts?", "No. Your editor watches the whole video and picks the moments most likely to stop the scroll. Got favorites? Add them in the notes."],
  ["How fast will I get my edit?", "Within 3 business days after we receive your video. You'll get a download link by email."],
  ["Who edits my video?", "A real, experienced human editor. Not an AI tool. We review every edit before it reaches you."],
  ["What can I send?", "Podcasts, interviews, talking-head videos, webinars or livestreams. For the podcast option, up to 60 minutes of raw footage."],
  ["Can I ask for changes?", "Yes. One round of revisions is included. Just reply to the delivery email."],
];

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

export default async function Home() {
  const spots = await getSpots();
  const soldOut = spots.left === 0;

  return (
    <PackageProvider>
      <Nav />

      {/* ================= HERO ================= */}
      <header className="hero">
        <HeroBackground />
        <div className="wrap hero-inner">
          <div className="pill">
            <span className="pill-tag">${PRICE}</span>
            <span className="live-dot" />
            <span><b>{spots.left}</b> of {spots.total} founding spots left</span>
          </div>
          <h1>
            One recording.
            <br />
            Clips that <span className="h1-icon"><ArrowIcon /></span> <span className="hl">perform.</span>
          </h1>
          <p className="lead">
            A real editor, not an AI clipper, turns your video into a publish-ready podcast episode or two
            premium shorts. Delivered in 3 business days. <b>${PRICE}, once.</b> Love it, or get every cent back.
          </p>
          <div className="hero-ctas">
            <a href="#book" className="btn btn-primary btn-lg">Claim my ${PRICE} spot</a>
            <a href="#call" className="btn btn-ghost btn-lg">Talk to a founder</a>
          </div>
          <div className="trust-row">
            <span><Check /> Pay once, no subscription</span>
            <span><Check /> Human editor, no AI slop</span>
            <span><Check /> 100% refund guarantee</span>
          </div>

          <div className="hero-cards">
            <article className="glass hero-card">
              <div className="visual"><Waveform /></div>
              <div className="body">
                <h3>Podcast episode</h3>
                <p>Every um, long pause and stumble gone. Clean audio, your intro, ready to publish.</p>
              </div>
            </article>
            <article className="glass hero-card">
              <div className="visual"><Phones /></div>
              <div className="body">
                <h3>2 premium shorts</h3>
                <p>Your strongest moments, cut vertical, with captions that keep people watching.</p>
              </div>
            </article>
            <article className="glass hero-card">
              <div className="visual"><StatusList /></div>
              <div className="body">
                <h3>3-day delivery</h3>
                <p>Book today, download in 3 business days. No chasing, no dashboards, no excuses.</p>
              </div>
            </article>
          </div>

          <div className="platforms">
            <p>Edited for the platforms you already post on</p>
            <div className="platform-row">
              <span>▶ YouTube</span><span>♫ Spotify</span><span>◉ Apple Podcasts</span>
              <span>♪ TikTok</span><span>◎ Instagram</span><span>in LinkedIn</span>
            </div>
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
            <a href="#book" className="btn btn-primary">Claim my spot</a>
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
                <h3>Captions that sound like you</h3>
                <p>Word-perfect, on-brand, animated to hold attention past the first second.</p>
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
              <div className="visual"><Shield /></div>
              <div className="body">
                <h3>Love it, or it&apos;s free</h3>
                <p>Not proud to post it? Full refund within 7 days of delivery.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ================= OFFER ================= */}
      <section id="offer" style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">Founding offer · {spots.total} spots only</p>
          <h2>
            Pick one. Pay once.
            <br />
            <span className="hl">Keep the results.</span>
          </h2>
          <p className="lead">The same editors and quality as our full plans, at a founding price we won&apos;t offer again.</p>
          <Meter taken={spots.taken} total={spots.total} />
        </div>
        <div className="wrap offer-grid">
          <article className="offer">
            <span className="tag">Option A</span>
            <div className="icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v5" /></svg>
            </div>
            <h3>1 podcast episode, fully edited</h3>
            <p>Your raw recording, turned into an episode you&apos;re proud to publish.</p>
            <div className="price"><span className="now">${PRICE}</span><span className="was">$299</span><span className="save">Save 67%</span></div>
            <ul className="checks">
              <li>Up to 60 minutes of raw footage</li>
              <li>Ums, silences and mistakes removed</li>
              <li>Audio leveling and noise cleanup</li>
              <li>Your intro, outro and branding</li>
              <li>1 round of revisions</li>
              <li>Delivered in 3 business days</li>
            </ul>
            <PickButton pkg="podcast">Book my podcast edit</PickButton>
          </article>
          <article className="offer featured">
            <span className="tag">Most popular</span>
            <div className="icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="2" width="12" height="20" rx="3" /><path d="m10.5 9 4 3-4 3z" /></svg>
            </div>
            <h3>2 premium short-form clips</h3>
            <p>Your best moments, built to stop the scroll on Reels, TikTok and Shorts.</p>
            <div className="price"><span className="now">${PRICE}</span><span className="was">$249</span><span className="save">Save 60%</span></div>
            <ul className="checks">
              <li>2 vertical clips (9:16), up to 60s each</li>
              <li>We find the moments worth sharing</li>
              <li>Animated captions that sound like you</li>
              <li>Hook, b-roll, zooms and your brand</li>
              <li>1 round of revisions</li>
              <li>Delivered in 3 business days</li>
            </ul>
            <PickButton pkg="shorts">Book my 2 shorts</PickButton>
          </article>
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
            <ul><li>A real editor who gets your content</li><li>Just send a link. That&apos;s it.</li><li>Consistent, on-brand quality</li><li>In your inbox in 3 business days</li></ul>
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
              <h3>Book in 2 minutes</h3>
              <p>Pick podcast or shorts and tell us about your show.</p>
              <ul><li>Choose your package</li><li>Share your video link</li><li>Add style notes (optional)</li></ul>
            </div>
            <div className="p-visual"><MockBooking /></div>
          </div>
          <div className="p-step" data-n="2">
            <div className="p-text">
              <span className="num">02</span>
              <h3>Pay ${PRICE}, once</h3>
              <p>Secure checkout on Gumroad. One payment, no subscription.</p>
              <ul><li>Card, Apple Pay or PayPal</li><li>Instant receipt</li><li>Refund guarantee included</li></ul>
            </div>
            <div className="p-visual"><MockCheckout /></div>
          </div>
          <div className="p-step" data-n="3">
            <div className="p-text">
              <span className="num">03</span>
              <h3>Your editor gets to work</h3>
              <p>A real editor cuts, cleans, captions and brands your video. We review every edit before it ships.</p>
              <ul><li>Best moments selected</li><li>Captions and branding</li><li>Quality check by a founder</li></ul>
            </div>
            <div className="p-visual"><EditorTimeline /></div>
          </div>
          <div className="p-step" data-n="4">
            <div className="p-text">
              <span className="num">04</span>
              <h3>Delivered in 3 days</h3>
              <p>A download link lands in your inbox. Post it, or ask for one round of changes.</p>
              <ul><li>Ready-to-post files</li><li>1 round of revisions</li><li>Love it, or get a refund</li></ul>
            </div>
            <div className="p-visual"><MockInbox /></div>
          </div>
        </div>
      </section>

      {/* ================= WHY 20 + GUARANTEE ================= */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap duo">
          <div className="duo-card">
            <div className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg></div>
            <h3>Why only {spots.total} spots?</h3>
            <p>
              Every founding order gets founder-level attention, and {spots.total} is how many we can do brilliantly
              at this price. When they&apos;re gone, the price goes back up. <b>{spots.left} left right now.</b>
            </p>
          </div>
          <div className="duo-card accent">
            <div className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg></div>
            <h3>The love-it guarantee</h3>
            <p>
              If you&apos;re not proud to post it, tell us within 7 days of delivery and we&apos;ll refund the full
              ${PRICE}. You take zero risk. We take all of it.
            </p>
          </div>
        </div>
      </section>

      {/* ================= BOOKING ================= */}
      <section id="book" className="booking">
        <div className="wrap booking-grid">
          <aside className="booking-aside">
            <p className="eyebrow">Claim your founding spot</p>
            <h2>
              2 minutes to book.
              <br />
              <span className="hl">3 days to results.</span>
            </h2>
            <p className="lead">
              <b>{spots.left} spots left</b> at ${PRICE}. Once they&apos;re gone, this price is gone too.
            </p>
            <div className="summary">
              <div className="summary-row"><span>Package</span><SummaryPackage /></div>
              <div className="summary-row"><span>Delivery</span><span>3 business days</span></div>
              <div className="summary-row"><span>Revisions</span><span>1 round</span></div>
              <div className="summary-row"><span>Guarantee</span><span>Full refund, 7 days</span></div>
              <div className="summary-row total"><span>Total today</span><span>${PRICE}</span></div>
            </div>
            <div className="secure">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
              Secure checkout by Gumroad. Card, Apple Pay or PayPal.
            </div>
          </aside>
          <BookingForm soldOut={soldOut} />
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
          <p className="lead">Not sure which option fits? Grab 30 minutes with a founder. No pitch, just honest advice on your content.</p>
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

      {/* ================= FINAL CTA ================= */}
      <section className="final">
        <div className="hero-bg" aria-hidden="true">
          <span className="blob b1" style={{ top: "auto", bottom: -260 }} />
          <span className="blob b2" style={{ top: "auto", bottom: -200 }} />
        </div>
        <div className="wrap" style={{ position: "relative" }}>
          <h2>
            Let&apos;s make something
            <br />
            <span className="hl">that performs.</span>
          </h2>
          <p className="lead">
            {spots.left} founding spots left at ${PRICE}. Claim yours before they&apos;re gone.
          </p>
          <div className="hero-ctas">
            <a href="#book" className="btn btn-primary btn-lg">Claim my ${PRICE} spot</a>
            <a href="#call" className="btn btn-ghost btn-lg">Book a call</a>
          </div>
        </div>
      </section>

      <Footer />
    </PackageProvider>
  );
}
