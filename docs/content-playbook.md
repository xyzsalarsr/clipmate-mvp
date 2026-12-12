# Clipmate Studio content and SEO playbook

This is the rulebook for the monthly content and SEO run. The agent definition in
`.claude/agents/content-seo.md` points here. Read it in full before every run.

The model is clipwing.pro's structure (blog, comparisons, free tools, changelog), not its volume
or its words. Clipwing has about 200 URLs. We grow slowly, one useful page at a time, so Google
never sees a burst of thin pages.

## 1. Who we write for

- Founders, SaaS companies and B2B or marketing podcasts, usually 1k to 50k YouTube subscribers.
- They use their show to win customers. They do not have time to clip it themselves.
- They compare: AI clippers (Opus Clip and similar), freelancers, agencies, and doing it in-house.

What we sell: a human editor picks the moments buyers care about and cuts vertical shorts.
Plans and policies live in `lib/config.ts`. Never restate a price or policy by hand: import it.

## 2. Monthly quota (hard limits)

Each run ships **at most 3 new URLs** and does **one refresh**:

| Slot | Every month | Notes |
|---|---|---|
| New article in `/blog` | 2 | From the backlog in section 7 |
| Refresh one existing page | 1 | Oldest `MODIFIED` date first. Real improvements only. |
| Free tool OR comparison page | 1, every other month (odd months) | Counts toward the 3 new URLs |
| Changelog entry | Only if something real shipped | Not a URL quota filler |

If a page cannot meet the quality bar in section 3, **ship fewer pages**. Zero new pages with a
good refresh is a successful month. Never pad to hit the number.

## 3. Quality bar (every new page must pass all of these)

1. **Search intent is real.** Run a WebSearch for the target query. Read the top results. Our page
   must answer the same question better, not a different question with the same keyword.
2. **No overlap.** Check every existing page's title, H1 and intent (`app/**/page.tsx`). If a page
   already answers the query, refresh that page instead of creating a new one.
3. **One original asset** a reader cannot get from the top results: a framework, a checklist, a
   worked example from a real public podcast transcript, a comparison table built from official
   sources, a calculator or a template.
4. **Facts only.** Every number, quote and claim must be true and sourced:
   - Our own facts: only what is in `lib/config.ts` and `components/CaseStudy.tsx`
     (the Motive case: one Short, 2.4M views, +1.7K subscribers, date range in `RANGE`).
   - Competitor facts (pricing, features): only from their official site, fetched during this run,
     written as "as of [Month YYYY]" with a link.
   - Industry stats: only with a named, linked primary source. If you cannot find one, write the
     sentence without the number.
   - Never invent customers, testimonials, case studies, quotes, results or reviews.
5. **Written for people.** Short paragraphs, plain words, one idea per section. Length follows the
   question: usually 1,000 to 2,000 words for articles, never padded.
6. **Links.** At least 3 internal links to relevant pages (service, pricing, a related guide) and
   1 to 3 external links to authoritative sources. Add links *to* the new page from 1 or 2
   existing related pages.
7. **One soft call to action** near the end (Pilot or a call). No hard sell in every section.

### Banned (these are what make a site look spammy)

- Keyword stuffing, exact-match keyword in every heading, or doorway pages that differ by one word.
- Programmatic or location pages ("podcast clipping in [city]"). Never.
- Copying or lightly rewording competitor text, including Clipwing's.
- New `FAQPage` schema (Google retired FAQ rich results). Visible FAQ sections are fine.
- HowTo schema.
- AI filler phrases: "in today's fast-paced world", "unlock", "unleash", "game-changer",
  "elevate", "delve", "navigate the landscape", "it's important to note", "in conclusion".
- Fake urgency, fake scarcity, fake "updated" dates. Only change `MODIFIED` when content changed.

## 4. Page conventions (match the existing pages)

Use `app/podcast-clips-for-lead-generation/page.tsx` as the template for articles.

- `const PATH`, `PAGE_URL`, `TITLE`, `DESCRIPTION`, `PUBLISHED`, `MODIFIED` at the top.
- Title 62 characters or fewer. The layout adds `| Clipmate Studio`; use `title: { absolute }`
  when the full title would pass 62 characters.
- Meta description 150 to 160 characters, a real summary, no stuffing.
- `alternates.canonical`, Open Graph (`type: "article"` with published and modified times) and
  Twitter card.
- JSON-LD `@graph` with `Article` (or `WebPage`) and `BreadcrumbList`. Link `author`/`publisher`
  to `${SITE_URL}/#organization`, `isPartOf` to `${SITE_URL}/#website`.
- `Nav`, `Footer`, `HeroBackground`, breadcrumb `nav.crumbs`, existing CSS classes only. Do not
  add new global styles unless a component truly needs them.
- Every new URL goes into `app/sitemap.ts` (fixed `lastModified` date, not `now`) and
  `public/llms.txt` with a one-line description.

### Blog structure

- Index: `app/blog/page.tsx`, listing posts from `data/posts.ts`
  (`slug`, `title`, `description`, `published`, `modified`), newest first.
- Each post: `app/blog/<slug>/page.tsx`. Breadcrumb: Home / Blog / Post.
- If `/blog` does not exist yet, the first run creates the index and `data/posts.ts`, adds a Blog
  link to the footer (not the main nav), and adds `/blog` to the sitemap and llms.txt.

### Free tools

- Client-side only (a `"use client"` component), no API keys, no uploads to a server.
- Must work fully without sign-up and be genuinely useful on its own.
- Page around the tool: what it does, how to use it, and a short guide. Path `/tools/<slug>`,
  with an index at `/tools` once there are two.

## 5. The monthly run, step by step

1. `git pull` on master. Read `docs/content-log.md` to see what was done before.
2. Pick this month's work from the backlog (section 7) and the refresh candidate.
3. For each new page: WebSearch the query, read the top results, write down the angle and the
   original asset before writing a word. If there is no clear angle, skip it.
4. Write the page following sections 3 and 4.
5. Self-review against the quality bar and the banned list. Read the page as the buyer would.
   Remove anything you cannot source.
6. Refresh: improve one existing page (fix outdated facts, add a better example, tighten copy,
   add internal links to the new pages). Update its `MODIFIED` and sitemap date.
7. Check: `./node_modules/.bin/tsc --noEmit`, then `npm run build`. Both must pass. If the dev
   preview is running, stop it before building, then start it again.
8. Preview each new or changed page (launch config `site`, port 3000): it renders, no console
   errors, title and description correct.
9. Append this month's entry to `docs/content-log.md` (format in that file).
10. Commit each page separately with a clear message, ending with the co-author line, and push to
    master. Never push a failing build. If something cannot be fixed, revert it and log why.

### Never touch in this run

Prices, plans, checkout links, policies (`lib/config.ts` values), the intake form, API routes,
`.env*`, legal pages, and the homepage hero copy. If one of these looks wrong, write it in the log
under "For the owner" instead of changing it.

## 6. Measuring

Google Search Console and paid Ahrefs data are not connected. Until they are:
- Record each page's target query in the log, so the owner can check its position in Search
  Console later.
- If the owner adds Search Console data to the log, use it to choose refreshes (pages with
  impressions but low clicks get a better title and description first).

## 7. Backlog (top = next)

Bottom of funnel first. Tick an item by moving it to the log, not by deleting the reason.

| # | Type | Working title | Target query | Angle / original asset |
|---|---|---|---|---|
| 1 | Article | Podcast Clipping Services Compared | podcast clipping services | Table built from each service's official site: who edits (human or AI), pricing model, turnaround, revisions. Dated "as of". |
| 2 | Article | What Is a Clipping Agency (and Do You Need One)? | what is a clipping agency | Decision checklist: DIY vs AI tool vs freelancer vs agency, by show size and time. |
| 3 | Tool | YouTube Shorts / TikTok / Reels Safe Zone Checker | shorts safe zone | Upload a frame locally, overlay each platform's UI zones. Client-side. |
| 4 | Article | How Much Does a Short-Form Video Editor Cost? | short form video editor cost | Cost ranges only from public, linked price pages. Time-per-clip breakdown from our own process. |
| 5 | Article | Unlimited Video Editing Services: How They Work | unlimited video editing service | Explain the one-active-request model honestly, with its trade-offs. Uses `UNLIMITED_POLICY`. |
| 6 | Article | How Long Can YouTube Shorts Be? | how long can youtube shorts be | Only YouTube's official help pages as the source. Add what length works for podcast clips and why. |
| 7 | Comparison | Clipmate Studio vs Descript | descript alternative for podcast clips | Official Descript pages only. Human-picked moments vs editing tool. |
| 8 | Article | How to Pick Clip-Worthy Moments From a Podcast | how to find clips in a podcast | The 3-part test: opens on a complete thought, has a turn, ends on a line. Worked examples from real public transcripts. |
| 9 | Tool | Hook Examples Library for Podcast Clips | podcast hook examples | Searchable list of hook templates by category, each with a B2B example. No invented results. |
| 10 | Article | Hire a Video Editor for Podcast Clips: Where and How | hire video editor for podcast clips | Brief template, what to ask in a trial, red flags. |
| 11 | Article | Do Podcast Clips Need Captions? | captions for podcast clips | Sourced accessibility facts plus caption style rules we use. |
| 12 | Article | Repurpose One Podcast Episode Into a Month of Content | repurpose podcast episode | Worked plan from one real public episode: clips, posts, newsletter. |
| 13 | Tool | Words to Minutes Calculator (for scripts and clips) | words to minutes | Client-side, speaking-rate presets, shows how long a Short script runs. |
| 14 | Comparison | Clipmate Studio vs Hiring a Freelancer | freelance video editor vs agency | Honest trade-offs, no made-up freelancer prices. |

Add new ideas at the bottom with the query and angle. Remove an idea only with a reason in the log.
