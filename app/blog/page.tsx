import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";
import { HeroBackground } from "@/components/Visuals";
import { SITE_NAME, SITE_URL } from "@/lib/config";
import { POSTS_NEWEST_FIRST } from "@/data/posts";

const PATH = "/blog";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "Blog: Podcast Clips for B2B Shows";
const DESCRIPTION =
  "Guides for founders and B2B podcasts on turning episodes into short clips: choosing a clipping service, what agencies do, and picking moments buyers care about.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: "website", url: PATH, siteName: SITE_NAME, title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${PAGE_URL}#blog`,
      url: PAGE_URL,
      name: `${SITE_NAME} blog`,
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      blogPost: POSTS_NEWEST_FIRST.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: `${PAGE_URL}/${p.slug}`,
        datePublished: p.published,
        dateModified: p.modified,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: PAGE_URL },
      ],
    },
  ],
};

export default function BlogIndex() {
  return (
    <>
      <JsonLd data={schema} />
      <Nav />
      <main>
        <header className="hero">
          <HeroBackground />
          <div className="wrap hero-inner">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Blog</span>
            </nav>
            <h1>
              The {SITE_NAME}
              <br />
              <span className="hl">blog.</span>
            </h1>
            <p className="lead">
              Plain guides for founders and B2B podcasts that want their episodes to bring in customers, not just
              views.
            </p>
          </div>
        </header>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap article">
            {POSTS_NEWEST_FIRST.map((post) => (
              <article key={post.slug} style={{ marginBottom: 40 }}>
                <h2 style={{ marginTop: 0 }}>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.description}</p>
                <p className="article-meta">
                  <time dateTime={post.published}>{formatDate(post.published)}</time>
                </p>
              </article>
            ))}
            <p>
              Looking for our other guides? Read{" "}
              <Link href="/podcast-clips-for-lead-generation">podcast clips for lead generation</Link> and{" "}
              <Link href="/ai-clipper-vs-human-editor">AI clipper vs human editor</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
