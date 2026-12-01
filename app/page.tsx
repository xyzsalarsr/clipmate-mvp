import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { Meter } from "@/components/Meter";
import { BookingForm, PackageProvider, PickButton, SummaryPackage } from "@/components/Booking";
import { PRICE } from "@/lib/config";
import { getSpots } from "@/lib/spots";

// Re-check the spot count at most once a minute.
export const revalidate = 60;

const FAQ: [string, string][] = [
  ["Why only $99, and why only 20 spots?", "We're launching. We want 20 founding creators to try real editing at a price that's a no-brainer, and tell us honestly what they think. After that, prices go back to normal."],
  ["Do I need to pick the moments for my shorts?", "No. Our editor watches your video and picks the moments most likely to stop the scroll. If you have favorites, add them in the notes."],
  ["How fast will I get my edit?", "Within 3 business days after we receive your video. We email you a download link."],
  ["Who edits my video?", "A real, experienced human editor. Not an AI tool. We review every edit before it goes out."],
  ["What can I send?", "Podcasts, interviews, talking-head videos, webinars or livestreams. For the podcast option, up to 60 minutes of raw footage."],
  ["Can I ask for changes?", "Yes. One round of revisions is included. Just reply to the delivery email."],
  ["What if I don't like it?", "Tell us within 7 days of delivery and we'll refund you in full through Gumroad."],
];

export default async function Home() {
  const spots = await getSpots();
  const soldOut = spots.left === 0;

  return (
    <PackageProvider>
      <Nav />

      {/* ============ HERO ============ */}
      <header className="hero center">
        <div className="wrap">
          <div className="spots-pill">
            <span className="dot" />
            <span>
              <b>{spots.left}</b> of {spots.total} founding spots left
            </span>
          </div>
          <p className="eyebrow">Founding customer offer</p>
          <h1>
            Smarter than AI clippers.
            <br />
            <span className="hl">Easier than hiring.</span>
          </h1>
          <p className="lead">
            Send us one video. A real editor turns it into a polished podcast episode or two scroll-stopping shorts,
            for <b>${PRICE}</b>. Only for our first {spots.total} customers.
          </p>
          <div className="hero-ctas">
            <a href="#book" className="btn btn-primary btn-lg">Book my ${PRICE} spot</a>
            <Link href="/schedule-call" className="btn btn-ghost btn-lg">Book a call</Link>
          </div>
          <Meter taken={spots.taken} total={spots.total} />
        </div>
      </header>

      {/* ============ OFFER ============ */}
      <section id="offer">
        <div className="wrap center">
          <p className="eyebrow">One price. Pick one.</p>
          <h2>
            ${PRICE} gets you <span className="hl">one of these.</span>
          </h2>
          <p className="lead" style={{ marginTop: 14 }}>
            Same editors, same quality as our full plans. We&apos;re opening {spots.total} founding spots to earn your
            trust and your feedback.
          </p>
        </div>
        <div className="wrap offer-grid">
          <article className="offer">
            <span className="tag">Option A</span>
            <div className="icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v5" /></svg>
            </div>
            <h3>1 podcast episode, fully edited</h3>
            <p>Your raw recording, cleaned up and ready to publish.</p>
            <div className="price"><span className="now">${PRICE}</span><span className="was">$299</span><span className="once">one-time</span></div>
            <ul className="checks">
              <li>Up to 60 minutes of raw footage</li>
              <li>Clean cuts: ums, silences and mistakes removed</li>
              <li>Audio leveling and noise cleanup</li>
              <li>Intro / outro and your branding</li>
              <li>1 round of revisions</li>
            </ul>
            <PickButton pkg="podcast">Book podcast edit</PickButton>
          </article>
          <article className="offer">
            <span className="tag">Option B</span>
            <div className="icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="2" width="12" height="20" rx="3" /><path d="m10.5 9 4 3-4 3z" /></svg>
            </div>
            <h3>2 premium short-form clips</h3>
            <p>The best moments of your video, made for Reels, TikTok and Shorts.</p>
            <div className="price"><span className="now">${PRICE}</span><span className="was">$249</span><span className="once">one-time</span></div>
            <ul className="checks">
              <li>2 vertical clips (9:16), up to 60s each</li>
              <li>We pick the moments that stop the scroll</li>
              <li>Animated captions that sound like you</li>
              <li>Hook, b-roll, zooms and your brand</li>
              <li>1 round of revisions</li>
            </ul>
            <PickButton pkg="shorts">Book 2 shorts</PickButton>
          </article>
        </div>
      </section>

      {/* ============ HOW ============ */}
      <section id="how" style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">No dashboards. No back-and-forth.</p>
          <h2>
            Book in two minutes. <span className="hl">Done in 3 days.</span>
          </h2>
        </div>
        <div className="wrap steps">
          <div className="step"><h3>Book your spot</h3><p>Pick podcast or shorts and tell us about your content.</p></div>
          <div className="step"><h3>Pay ${PRICE}</h3><p>Secure checkout with Gumroad. Card, Apple Pay or PayPal.</p></div>
          <div className="step"><h3>Send your video</h3><p>Share a Google Drive, Dropbox or YouTube link.</p></div>
          <div className="step"><h3>Get it by email</h3><p>Your edit lands in your inbox within 3 business days.</p></div>
        </div>
      </section>

      {/* ============ COMPARE ============ */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <p className="eyebrow">Your content. Our editing.</p>
          <h2>
            Skip the AI slop <span className="hl">and the hiring process.</span>
          </h2>
        </div>
        <div className="wrap compare">
          <div className="col">
            <h3>AI clippers</h3>
            <ul><li>Generic edits</li><li>Random moments</li><li>You still fix everything</li><li>Misses the key idea</li></ul>
          </div>
          <div className="col us">
            <h3>Clipmate</h3>
            <ul><li>A real editor, matched to you</li><li>Just send a link</li><li>Consistent, high-quality edits</li><li>Delivered in 3 business days</li></ul>
          </div>
          <div className="col">
            <h3>Freelance editor</h3>
            <ul><li>Re-explain your brand each time</li><li>Chase files and deadlines</li><li>Screen strangers</li><li>Start over when they disappear</li></ul>
          </div>
        </div>
      </section>

      {/* ============ BOOKING ============ */}
      <section id="book" className="booking">
        <div className="wrap booking-grid">
          <aside className="booking-aside">
            <p className="eyebrow">Book your founding spot</p>
            <h2>
              Let&apos;s make <span className="hl">something.</span>
            </h2>
            <p className="lead">
              Fill this in, pay with Gumroad, and your editor starts right away. <b>{spots.left}</b> spots left at
              this price.
            </p>
            <div className="summary">
              <div className="summary-row"><span>Package</span><SummaryPackage /></div>
              <div className="summary-row"><span>Delivery</span><span>3 business days</span></div>
              <div className="summary-row"><span>Revisions</span><span>1 round</span></div>
              <div className="summary-row total"><span>Total today</span><span>${PRICE}</span></div>
            </div>
            <div className="secure">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
              Secure payment by Gumroad. Not happy? Full refund.
            </div>
          </aside>
          <BookingForm soldOut={soldOut} />
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq">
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

      <section className="final" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="final-card">
            <h2>Start today. Get seen tomorrow.</h2>
            <p>
              Only <b>{spots.left}</b> founding spots left at ${PRICE}.
            </p>
            <div className="hero-ctas">
              <a href="#book" className="btn btn-lg">Book my spot</a>
              <Link href="/schedule-call" className="btn btn-lg btn-on-accent">Book a call</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PackageProvider>
  );
}
