import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";
import { HeroBackground } from "@/components/Visuals";
import { DELIVERY_CLIPS, LOWEST_PRICE, REFUND_POLICY, SITE_NAME, SITE_URL } from "@/lib/config";

const PATH = "/podcast-clips-for-lead-generation";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "Podcast Clips for Lead Generation: A Guide";
const DESCRIPTION =
  "How to use podcast clips to bring in leads: which moments to pick, the next step that fits each one, how to link and tag every clip, and how to tell it works.";
const PUBLISHED = "2026-12-09";
const MODIFIED = "2026-12-14";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
  },
  twitter: { card: "summary_large_image", title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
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
        { "@type": "ListItem", position: 2, name: "Podcast clips for lead generation", item: PAGE_URL },
      ],
    },
  ],
};

const MOMENTS: [string, string][] = [
  ["A buyer's question, answered", "Someone asks the thing your buyers ask on sales calls, and you or your guest answers it clearly."],
  ["A strong opinion", "A clear point of view on how your industry does something wrong. Buyers remember people who take a side."],
  ["A short story with a result", "A customer, a mistake, a turnaround. Stories with a before and after are easy to follow in under a minute."],
  ["A framework or a number", "\"There are three reasons this fails\" gives the viewer something to take away and a reason to want the rest."],
  ["An objection, handled", "The worry that stops buyers from moving forward, named and answered without a sales pitch."],
];

/** Moment type, what the viewer is likely thinking, and the next step that fits. */
const NEXT_STEPS: [string, string, string][] = [
  ["A buyer's question, answered", "\u201cThat is my question too.\u201d", "Ask what they would add, in the post. Replies start conversations."],
  ["A strong opinion", "\u201cDo I agree?\u201d", "Ask where they stand. Disagreement in the replies is still a conversation."],
  ["A short story with a result", "\u201cCould that happen for us?\u201d", "The full episode, so they hear the whole story."],
  ["A framework or a number", "\u201cI want the full list.\u201d", "A free checklist or template on the same topic."],
  ["An objection, handled", "\u201cThat was my worry.\u201d", "A booking link. This viewer is closest to buying."],
];

const FAQ: [string, string][] = [
  [
    "Do podcast clips really bring in leads?",
    "They can, when the clip speaks to a specific buyer and gives them a next step. Clips picked only for views tend to bring views. Clips picked for what a buyer cares about are more likely to bring conversations.",
  ],
  [
    "How many clips should I post per episode?",
    "Enough to post regularly without lowering quality. For most B2B shows, a few strong clips per episode is better than many weak ones. Consistency over months matters more than volume in one week.",
  ],
  [
    "How long should a lead generation clip be?",
    "As long as the point needs, and no longer. Most work under a minute. Start on the hook, cut every warm-up sentence, and end right after the point lands.",
  ],
  [
    "Should every clip have a call to action?",
    "Every clip should make the next step obvious, but it does not need a hard sell. Often the best call to action is the full episode, a free resource, or a reply to your post.",
  ],
];

export default function PodcastClipsForLeadGeneration() {
  return (
    <>
      <JsonLd data={schema} />
      <Nav />
      <main>
        <header className="hero">
          <HeroBackground />
          <div className="wrap hero-inner">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Podcast clips for lead generation</span>
            </nav>
            <h1>
              Podcast clips for
              <br />
              <span className="hl">lead generation.</span>
            </h1>
            <p className="lead">
              Most podcast clips are made for views. This guide is about clips made for buyers: which moments to pick,
              how to end each one, where to post, and how to know it is working.
            </p>
            <p className="article-meta">
              By the {SITE_NAME} team · <time dateTime={PUBLISHED}>December 9, 2026</time> · Updated{" "}
              <time dateTime={MODIFIED}>December 14, 2026</time>
            </p>
          </div>
        </header>

        <section style={{ paddingTop: 0 }}>
          <article className="wrap article">
            <div className="article-tldr">
              <p className="eyebrow">The short version</p>
              <p>
                A clip brings in leads when it does three things: it speaks to one kind of buyer, it shows you
                understand their problem, and it gives them an easy next step. Pick moments for what they say to that
                buyer, not for how loud they are, and post them where your buyers already spend time.
              </p>
            </div>

            <h2>Views and leads are different goals</h2>
            <p>
              A clip that goes viral with the wrong audience does little for a B2B company. A clip seen by a few
              hundred of the right people can start real sales conversations. So the first decision is not about
              editing at all. It is about who the clip is for.
            </p>
            <p>
              Write down your buyer in one sentence before you choose a single moment. For example: &ldquo;Heads of
              marketing at software companies with 20 to 200 people.&rdquo; Every choice after that gets easier.
            </p>

            <h2>Five kinds of moments that sell</h2>
            <p>
              When you watch an episode with your buyer in mind, look for these. One good episode usually has several.
            </p>
            <ol className="article-steps">
              {MOMENTS.map(([name, text]) => (
                <li key={name}>
                  <strong>{name}.</strong> {text}
                </li>
              ))}
            </ol>
            <p>
              Notice what is not on the list: the funniest moment, the loudest moment, the moment with the famous
              guest saying something general. Those can be good for reach. They are rarely what makes a buyer reach
              out.
            </p>

            <h2>How to cut a clip that works</h2>
            <ul className="checks">
              <li>Start on the hook. Cut &ldquo;So, yeah, great question&rdquo; and start on the answer.</li>
              <li>Keep one idea per clip. If a moment has two points, make two clips.</li>
              <li>Add captions, so the clip still makes sense to someone watching with the sound off.</li>
              <li>Put a short title on screen that names the problem, in your buyer&rsquo;s words.</li>
              <li>End right after the point lands. A clean ending beats a long fade.</li>
              <li>Keep your branding the same on every clip, so people start to recognize you.</li>
            </ul>

            <h2>Give every clip a next step</h2>
            <p>
              A viewer who likes a clip needs somewhere to go. The next step should match how warm they are. Most
              people seeing a short clip are not ready for a sales call, so offer something smaller first.
            </p>
            <ul className="checks">
              <li>The full episode, for people who want more</li>
              <li>A free resource on the same topic, like a checklist or template</li>
              <li>A question in the post that invites a reply or a direct message</li>
              <li>A booking link, for the few who are ready now</li>
            </ul>

            <h2>Match the next step to the moment</h2>
            <p>
              The kind of moment tells you how warm the viewer is. Use the same five moments from above, and give each
              one the next step that fits what the viewer is thinking at the end of the clip.
            </p>
          </article>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap" style={{ maxWidth: 900 }}>
            <div className="plan-table-wrap" style={{ marginTop: 24 }}>
              <table className="plan-table compare-table">
                <thead>
                  <tr>
                    <th scope="col">Moment</th>
                    <th scope="col">The viewer thinks</th>
                    <th scope="col">Next step that fits</th>
                  </tr>
                </thead>
                <tbody>
                  {NEXT_STEPS.map(([moment, thought, step]) => (
                    <tr key={moment}>
                      <th scope="row">{moment}</th>
                      <td>{thought}</td>
                      <td>{step}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <article className="wrap article">
            <h2>Make the link clickable on YouTube Shorts</h2>
            <p>
              On YouTube Shorts, a link typed into the description or a comment is not clickable. YouTube lists both as
              non-clickable on its{" "}
              <a href="https://support.google.com/youtube/answer/13748639?hl=en" target="_blank" rel="noopener">
                sharing links help page
              </a>{" "}
              (as of December 2026). So &ldquo;link in the description&rdquo; does not work on a Short.
            </p>
            <p>
              Use the <strong>related video</strong> setting instead. In YouTube Studio, open the Short, pick a related
              video from your channel and save. Viewers then see a clickable link below your channel handle, so each
              clip can point straight to its full episode. It needs advanced feature access, and the linked video has
              to be public or unlisted (
              <a href="https://support.google.com/youtube/answer/14075157?hl=en" target="_blank" rel="noopener">
                YouTube Help
              </a>
              , as of December 2026).
            </p>

            <h2>Where to post</h2>
            <p>
              Post where your buyers already are. For many B2B companies that means LinkedIn first, often from the
              founder&rsquo;s or host&rsquo;s own profile, since people tend to engage more with a person than with a
              logo. YouTube Shorts helps people find your full episodes. TikTok and Instagram Reels can work too,
              depending on your buyer.
            </p>
            <p>
              Clips are also useful outside social media: in sales emails, on landing pages, in a reply to a
              prospect&rsquo;s question. A two-minute clip of you answering exactly what a prospect asked can do more
              than a long follow-up email.
            </p>

            <h2>How to tell if it is working</h2>
            <p>
              Views are easy to see and easy to over-value. For lead generation, track what happens after the view.
            </p>
            <ul className="checks">
              <li>Clicks to your site or episode, using tagged links</li>
              <li>Replies, comments and direct messages from people who fit your buyer</li>
              <li>Profile visits and new followers who fit your buyer</li>
              <li>Calls booked where the person mentions a clip</li>
            </ul>

            <h3>Tag every clip link the same way</h3>
            <p>
              Tagged links tell your analytics which clip sent each visit. Google Analytics recommends always setting{" "}
              <code>utm_source</code>, <code>utm_medium</code> and <code>utm_campaign</code>, notes that values are
              case sensitive, and suggests <code>utm_content</code> to tell creatives apart (
              <a href="https://support.google.com/analytics/answer/10917952?hl=en" target="_blank" rel="noopener">
                Analytics Help
              </a>
              ). For clips, one simple scheme:
            </p>
            <ul className="checks">
              <li><code>utm_source</code>: the platform, such as <code>linkedin</code> or <code>youtube</code></li>
              <li><code>utm_medium</code>: always <code>social</code></li>
              <li><code>utm_campaign</code>: the episode, such as <code>ep42</code></li>
              <li><code>utm_content</code>: the moment type and topic, such as <code>objection-pricing</code></li>
            </ul>
            <p>
              Keep every value lowercase. A LinkedIn post for that clip would link to{" "}
              <code style={{ overflowWrap: "anywhere" }}>yoursite.com/ep42?utm_source=linkedin&amp;utm_medium=social&amp;utm_campaign=ep42&amp;utm_content=objection-pricing</code>.
              After a few episodes you can see which kinds of moments send visitors, not only which clips got views.
            </p>
            <p>
              Give it time. One clip rarely brings a lead on its own. A steady stream of clips that all speak to the
              same buyer builds the trust that makes them reach out.
            </p>

            <h2>Doing it yourself or getting help</h2>
            <p>
              You can run all of this in house, with an AI clipping tool, or with an editor. The hard part is not the
              cutting. It is watching every episode with your buyer in mind and picking the right moments, week after
              week. Read{" "}
              <Link href="/ai-clipper-vs-human-editor">AI clipper vs human editor</Link> for how those options compare,
              or see how our <Link href="/podcast-clipping-service">podcast clipping service</Link> handles it for
              you. If you are weighing outside help, our side-by-side of{" "}
              <Link href="/blog/podcast-clipping-services-compared">podcast clipping services</Link> shows who picks
              the moments and how each one prices, and{" "}
              <Link href="/blog/what-is-a-clipping-agency">what is a clipping agency</Link> explains the models sold
              under that name.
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
              Get clips picked
              <br />
              <span className="hl">for your buyers.</span>
            </h2>
            <p className="lead">
              Send one episode and tell us who you sell to. {DELIVERY_CLIPS} One clip costs ${LOWEST_PRICE}.{" "}
              {REFUND_POLICY}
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
