# Content and SEO log

One entry per weekly run (dated YYYY-MM-DD), newest at the top. The run reads this first and counts this month's new URLs against the limit of 3.

Format:

```
## YYYY-MM-DD
New pages:
- /path: title. Target query: "...". Original asset: ...
Refreshed:
- /path: what changed and why.
Skipped or removed from backlog:
- item: reason.
For the owner:
- anything that needs a human (prices look wrong, a fact to confirm, Search Console to check).
Checks: tsc pass/fail, build pass/fail, pages previewed.
```

---

## 2026-12
New pages:
- /blog: blog index (first run), listing posts from data/posts.ts. Blog link added to the footer, /blog added to sitemap and llms.txt.
- /blog/podcast-clipping-services-compared: Podcast Clipping Services Compared: Editors, Prices, Speed. Target query: "podcast clipping services". Original asset: table of five options (Clipmate Studio, Brevis, Ship Your Pod, EditBuddy, OpusClip) built only from each official page read on 2026-12-12, with "Not stated" where a page is silent, plus an 8-question checklist for any clipping service. Backlog #1.
- /blog/what-is-a-clipping-agency: What Is a Clipping Agency (and Do You Need One)? Target query: "what is a clipping agency". Original asset: clipper network vs editing service table and a situation-by-situation decision checklist (DIY, AI tool, freelancer, service, agency). The SERP is mostly about pay-per-view clipper networks, so the page explains that model honestly and says Clipmate is not one. Only outside number: Content Rewards' published $2,000 to $15,000 starting range, attributed and dated. Backlog #2.
Refreshed:
- /compare/opus-clip-alternative: re-checked against opus.pro/pricing (2026-12-12). Pricing row now states Free / Starter $15/mo / Pro $29/mo / Business custom instead of "paid in credits" (no credit allowance is published on the page); speed row no longer claims "minutes" (not stated on the official page); free-plan limits added (watermark on animated captions, 3-day exports); added visible updated date and dateModified; linked both new articles. Sitemap date fixed to 2026-12-12.
- Also added a link to the comparison article from /ai-clipper-vs-human-editor (link only, MODIFIED not changed).
Skipped or removed from backlog:
- Free tool / comparison slot: December is an even month, so none this run.
- Changelog: nothing new shipped to customers this month.
For the owner:
- PRICES.growth and PRICES.scale in lib/config.ts still carry "TODO: confirm" comments. The new comparison article shows these prices, so please confirm them.
- Competitor rows in /blog/podcast-clipping-services-compared go stale fast. Re-check them in a future refresh.
- Track positions in Search Console for "podcast clipping services" and "what is a clipping agency".
- The dev preview (launch config "site") could not be started in this automated run (start was declined), so pages were checked from the production build's prerendered HTML (title, description, canonical, H1, JSON-LD, links) instead of in a browser. Please open the three new pages once to confirm there are no console errors.
Checks: tsc pass, build pass, pages verified from build output (browser preview not available).

---

## 2026-12 (set up, before the first run)

Pages that existed when the agent was set up:
- / (home), /pricing, /podcast-clipping-service, /compare/opus-clip-alternative,
  /ai-clipper-vs-human-editor, /podcast-clips-for-lead-generation, /about, /privacy, /terms.

Monthly plans changed to unlimited, one active request at a time (commit 0ef6a1d).
