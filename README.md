# Clipmate (clipmate.studio)

Landing page for Clipmate, a human-led short-form video editing service for founders, SaaS companies and B2B podcasts. Next.js (App Router), no database.

Flow: landing page → Gumroad checkout → customer opens `/start` from the receipt → submission is posted to Telegram.

## Where to change things

| What | File |
|---|---|
| Prices, contact email, headline, policy wording | `lib/config.ts` |
| Gumroad checkout URLs | `config/checkout.ts` (env vars) |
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

Checkout links live in `config/checkout.ts` and come from env vars:

| Env var | Plan |
|---|---|
| `NEXT_PUBLIC_GUMROAD_PILOT_URL` | Pilot, one-time $24.99 |
| `NEXT_PUBLIC_GUMROAD_GROWTH_URL` | Growth, Gumroad membership $390/month |
| `NEXT_PUBLIC_GUMROAD_SCALE_URL` | Scale, Gumroad membership $790/month |

Use each product's page URL, e.g. `https://salarrismantab.gumroad.com/l/<permalink>` (add `?wanted=true` to skip to payment). The landing page loads `gumroad.js` once, and plan buttons have the `gumroad-button` class, so checkout opens as an overlay. If the script is blocked, the button is a normal link to Gumroad in the same tab. Defaults point to the live products (`/l/clipmate-pilot`, `/l/clipmate-growth-monthly`, `/l/clipmate-scale-monthly`); env vars override them.

Each Gumroad product's content and receipt should link to `https://clipmate.studio/start`.

### Ping webhook (optional)

`POST /api/gumroad/ping` logs each sale, refund and subscription event (event type, email, product name, price, subscription ID) to the server log. No database.

1. Set `GUMROAD_PING_SECRET` (a long random string) and `GUMROAD_SELLER_ID` in Vercel. The route returns 404 while the secret is empty.
2. In Gumroad: Settings → Advanced → Ping, set the URL to `https://clipmate.studio/api/gumroad/ping?secret=<GUMROAD_PING_SECRET>` and click "Send test ping".
3. Requests with the wrong `secret` or a different `seller_id` get 403. Read events in Vercel → Logs (search `[gumroad]`).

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
