# Clipmate (clipmate.studio)

Landing page for Clipmate, a human-led short-form video editing service for founders, SaaS companies and B2B podcasts. Next.js (App Router), no database.

Flow: landing page → Gumroad checkout → customer opens `/start` from the receipt → submission is posted to Telegram.

## Where to change things

| What | File |
|---|---|
| Prices, checkout URLs, contact email, headline, policy wording | `lib/config.ts` |
| Recent work (video samples) | `data/samples.ts` (section is hidden while empty) |
| Testimonials | `data/testimonials.ts` (section is hidden while empty) |
| Landing page sections and FAQ | `app/page.tsx` |
| Privacy policy / Terms | `app/privacy/page.tsx`, `app/terms/page.tsx` |
| Team photos | `public/team/` |
| Post-purchase form | `app/start/`, `components/IntakeForm.tsx` |
| Telegram delivery | `lib/telegram.ts`, `app/api/booking/route.ts` |
| Styles | `app/globals.css` |

Policy strings (`REFUND_POLICY`, `DELIVERY_CLIPS`, `DELIVERY_FULL_EPISODE`, `CANCEL_POLICY`) are defined once in `lib/config.ts` and reused everywhere, so the wording stays identical across the hero, plans, FAQ, footer and legal pages.

## Run locally

```powershell
npm install
```
```powershell
Copy-Item .env.example .env.local
```
```powershell
npm run dev
```

Open `http://localhost:3000`.

## Checkout (Gumroad)

Set the three checkout URLs in `lib/config.ts` (`CHECKOUT_URLS`) or via `NEXT_PUBLIC_CHECKOUT_*` env vars. While a URL still starts with `TODO`, its plan button sends people to the booking call instead of a broken link. Growth and Scale need Gumroad membership (monthly) products.

Each Gumroad product's content and receipt should link to `https://clipmate.studio/start`.

## Recent work

Put videos and posters in `public/work/` and list them in `data/samples.ts`. Videos use `preload="none"` and a poster, are muted, and play on hover or tap. Add `rawVideoUrl` to enable the Before/After toggle.

## Telegram

1. Put `TELEGRAM_BOT_TOKEN` (from @BotFather) in `.env.local` and in Vercel. Never commit it.
2. Add the bot to the supergroup with permission to post.
3. Defaults point to `https://t.me/c/4351657870/34` (chat `-1004351657870`, topic `34`).

`/start` is open to anyone and not indexed. Before starting work, check in Gumroad that the submitted email has paid.

## SEO

`app/robots.ts`, `app/sitemap.ts`, `app/opengraph-image.tsx`, and metadata in `app/layout.tsx`. The headline in `lib/config.ts` is used for `<title>`, `og:title` and `twitter:title`.

## Product Hunt

Gallery images, logo and listing copy are in `producthunt/`. To regenerate the images from the running site: `npm run dev`, then `node scripts/producthunt.mjs`.

## Deploy (Vercel)

Import the repo, add the env vars from `.env.example`, deploy.
