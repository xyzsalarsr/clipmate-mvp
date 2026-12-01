# Clipmate MVP — پیشنهاد ۹۹ دلاری برای ۲۰ مشتری اول (Next.js)

لندینگ ← فرم بوکینگ ← پرداخت در Gumroad ← صفحه تشکر. بدون پنل و بدون دیتابیس.

## ساختار
| مسیر | کاربرد |
|---|---|
| `app/page.tsx` | لندینگ؛ دکمه‌های خرید مستقیم به Gumroad می‌روند |
| `app/start/` | صفحه بعد از خرید (`/start`): مشتری اسم، ایمیل و لینک ویدیو را وارد می‌کند |
| `app/api/booking/route.ts` | اطلاعات فرم `/start` را سمت سرور به Formspree/وبهوک می‌فرستد |
| `components/IntakeForm.tsx` | فرم صفحه `/start` |
| `components/Founders.tsx` | بخش فاندرها (سالار و رضا) |
| `lib/spots.ts` | شمارنده ۲۰ جای خالی (خودکار از Gumroad یا دستی) |
| `lib/config.ts` | قیمت، تعداد جای خالی، نام پکیج‌ها |
| `app/globals.css` | استایل (رنگ‌ها و فونت Geist مثل سایت اصلی) |

## سئو و اشتراک‌گذاری
- `app/robots.ts` ← `/robots.txt` (صفحه `/start` و API ایندکس نمی‌شوند)
- `app/sitemap.ts` ← `/sitemap.xml`
- `app/opengraph-image.tsx` ← تصویر پیش‌نمایش لینک (۱۲۰۰×۶۳۰) برای تلگرام، X، لینکدین و واتساپ
- متادیتا و Open Graph در `app/layout.tsx`؛ متن‌ها در `lib/config.ts`
- **مهم:** `NEXT_PUBLIC_SITE_URL` را روی دامنه واقعی‌ات بگذار تا لینک‌های sitemap و OG درست باشند.

## Book a call
تقویم Cal.com (`cal.com/clipmate/30min`، همان لینک سایت اصلی) در بخش `#call` صفحه اصلی است. آدرس قدیمی `/schedule-call` به همین بخش ریدایرکت می‌شود. برای تغییر، `CAL_LINK` را در `lib/config.ts` عوض کن.

## اجرا
```powershell
npm install
```
```powershell
Copy-Item .env.example .env.local
```
```powershell
npm run dev
```
سپس `http://localhost:3000` را باز کن.

## تنظیمات (`.env.local`)

### ۱. Gumroad (انجام شده)
سه محصول ساخته و منتشر شده‌اند (دلار، حداکثر ۲۰ فروش، بازپرداخت ۱۴ روزه، دکمه «Send us your video» به `https://clipmate.studio/start` در Content و رسید):

| پلن | قیمت | Checkout |
|---|---|---|
| Starter | $49 | `gumroad.com/checkout?product=jcffdx&quantity=1` |
| Growth | $99 | `gumroad.com/checkout?product=sjeteg&quantity=1` |
| Pro | $249 | `gumroad.com/checkout?product=wxthb&quantity=1` |

پلن‌ها و قیمت‌ها در `lib/config.ts` (`PLANS`) هستند. دکمه‌های سایت مستقیم به صفحه Checkout می‌روند.

### Telegram (ارسال فرم‌ها به گروه)
1. `TELEGRAM_BOT_TOKEN` را (از BotFather) در `.env.local` و Vercel بگذار. هیچ‌وقت کامیتش نکن.
2. بات را به سوپرگروه اضافه کن و اجازه ارسال پیام بده.
3. پیش‌فرض‌ها برای `https://t.me/c/4351657870/34` تنظیم شده‌اند (`TELEGRAM_CHAT_ID=-1004351657870`، `TELEGRAM_THREAD_ID=34`). اگر گروه Topics ندارد، خودش به چت اصلی می‌فرستد.

صفحه `/start` برای همه باز است (در گوگل ایندکس نمی‌شود). هر فرم با ایمیلی که مشتری در Gumroad استفاده کرده می‌آید؛ قبل از شروع کار، در Gumroad چک کن که آن ایمیل پرداخت داشته باشد. آدرس قدیمی `/thank-you` به `/start` ریدایرکت می‌شود.

### ۲. شمارنده خودکار جای خالی (پیشنهادی)
`GUMROAD_ACCESS_TOKEN` و `GUMROAD_PRODUCT_IDS` (شناسه API هر ۳ محصول، با کاما) را بگذار. سایت هر ۶۰ ثانیه مجموع فروش‌ها را از Gumroad می‌خواند و وقتی به ۲۰ برسد، دکمه‌های خرید «Sold out» می‌شوند.
اگر خالی باشند، عدد `SPOTS_TAKEN` استفاده می‌شود و باید دستی آپدیتش کنی.

### ۳. مقصد دوم (اختیاری)
`BOOKING_WEBHOOK_URL` (مثلاً Formspree) هم اگر بگذاری، فرم‌ها آنجا هم می‌روند.

## Product Hunt
عکس‌های گالری، لوگو و متن لیستینگ در `producthunt/` هستند. برای ساخت دوباره عکس‌ها از روی سایت: `npm run dev` و بعد `node scripts/producthunt.mjs`.

## انتشار روی Vercel
1. پروژه را در GitHub بگذار و در [vercel.com](https://vercel.com) ایمپورت کن.
2. همان متغیرهای `.env.local` را در Settings → Environment Variables وارد کن.
3. Deploy.

## قبل از لانچ چک کن
- [ ] `TELEGRAM_BOT_TOKEN` در Vercel تنظیم شده و بات در گروه است
- [ ] `NEXT_PUBLIC_CONTACT_EMAIL` ایمیل واقعی است
- [ ] قیمت‌های خط‌خورده ($79، $249، $599 در `lib/config.ts`) درست‌اند
- [ ] شرط بازپرداخت ۷ روزه در FAQ با سیاستت یکی است
