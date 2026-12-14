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

## 2026-12-14
New pages:
- None. December already has 3 new URLs (/blog, /blog/podcast-clipping-services-compared, /blog/what-is-a-clipping-agency), so this run is a refresh (playbook section 2).
Refreshed:
- /podcast-clips-for-lead-generation (oldest MODIFIED, 2026-12-09, tied with /ai-clipper-vs-human-editor; chosen as the higher-priority bottom-of-funnel page). Target query: "podcast clips for lead generation". The top results for "podcast clips for lead generation B2B" are vendor blogs about podcasts in general; none says which next step fits which clip or how to track clips. Changes:
  - New original asset: "Match the next step to the moment" table, mapping the page's five moment types to what the viewer is thinking and the next step that fits.
  - New section "Make the link clickable on YouTube Shorts": links in Shorts descriptions and comments are not clickable, use the related video setting (clickable link below the channel handle; needs advanced feature access; video must be public or unlisted). Sources: YouTube Help answer 13748639 and 14075157, read 2026-12-14, dated "as of December 2026".
  - New "Tag every clip link the same way": a UTM naming scheme for clips, based on Google Analytics Help answer 10917952 (always set utm_source, utm_medium, utm_campaign; values are case sensitive; utm_content tells creatives apart).
  - Removed an unsourced claim ("Many people watch with the sound off"); captions line now states the reason without a statistic.
  - Linked both December blog posts. Meta description rewritten to 158 characters (was under 150). MODIFIED, visible "Updated" date, sitemap date and llms.txt line updated.
Skipped or removed from backlog:
- New page (backlog #3, Shorts safe zone checker): monthly limit of 3 new URLs reached. It stays next in the backlog for January.
- Changelog: nothing new shipped to customers.
For the owner:
- PRICES.growth and PRICES.scale in lib/config.ts still carry "TODO: confirm" comments (unchanged, not touched).
- Track "podcast clips for lead generation" in Search Console to see whether the refresh moves it.
- 2026-12-28 is the last Monday of December: that run is another refresh (/ai-clipper-vs-human-editor is the next oldest).
Checks: tsc pass, build pass, page previewed in the dev server (launch config "site") on desktop and 375px mobile: renders, no console errors, no horizontal overflow, title, description and dateModified correct.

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
