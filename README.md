# Clipmate MVP — پیشنهاد ۹۹ دلاری برای ۲۰ مشتری اول (Next.js)

لندینگ ← فرم بوکینگ ← پرداخت در Gumroad ← صفحه تشکر. بدون پنل و بدون دیتابیس.

## ساختار
| مسیر | کاربرد |
|---|---|
| `app/page.tsx` | لندینگ + بخش بوکینگ |
| `app/thank-you/` | صفحه بعد از پرداخت (`/thank-you`) |
| `app/api/booking/route.ts` | اطلاعات فرم را سمت سرور به Formspree/وبهوک می‌فرستد |
| `components/Booking.tsx` | فرم بوکینگ و انتخاب پکیج |
| `lib/spots.ts` | شمارنده ۲۰ جای خالی (خودکار از Gumroad یا دستی) |
| `lib/config.ts` | قیمت، تعداد جای خالی، نام پکیج‌ها |
| `app/globals.css` | استایل (رنگ‌ها و فونت Geist مثل سایت اصلی) |

## سئو و اشتراک‌گذاری
- `app/robots.ts` ← `/robots.txt` (صفحه تشکر و API ایندکس نمی‌شوند)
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

### ۱. Gumroad (ضروری)
1. یک محصول با قیمت **$99** بساز و دو Version: `1 Podcast episode` و `2 Premium shorts`.
2. **Limit quantity** را روی **20** بگذار.
3. در Content محصول لینک `https://سایتت/thank-you` را بگذار.
4. لینک محصول را در `NEXT_PUBLIC_GUMROAD_PODCAST_URL` و `NEXT_PUBLIC_GUMROAD_SHORTS_URL` بگذار.

سایت `booking` و `package` را به لینک Gumroad اضافه می‌کند تا هر پرداخت به فرم بوکینگش وصل شود.

### ۲. شمارنده خودکار جای خالی (پیشنهادی)
`GUMROAD_ACCESS_TOKEN` و `GUMROAD_PRODUCT_ID` را بگذار. سایت هر ۶۰ ثانیه تعداد فروش را از Gumroad می‌خواند و وقتی به ۲۰ برسد، فرم خودش «لیست انتظار» می‌شود.
اگر خالی باشند، عدد `SPOTS_TAKEN` استفاده می‌شود و باید دستی آپدیتش کنی.

### ۳. دریافت اطلاعات فرم
در [formspree.io](https://formspree.io) یک فرم بساز و آدرسش را در `BOOKING_WEBHOOK_URL` بگذار. اگر خالی باشد، بوکینگ‌ها فقط در لاگ سرور نوشته می‌شوند.

## انتشار روی Vercel
1. پروژه را در GitHub بگذار و در [vercel.com](https://vercel.com) ایمپورت کن.
2. همان متغیرهای `.env.local` را در Settings → Environment Variables وارد کن.
3. Deploy.

## قبل از لانچ چک کن
- [ ] لینک‌های Gumroad واقعی‌اند
- [ ] `NEXT_PUBLIC_CONTACT_EMAIL` ایمیل واقعی است
- [ ] قیمت‌های خط‌خورده ($299 و $249 در `app/page.tsx`) درست‌اند
- [ ] شرط بازپرداخت ۷ روزه در FAQ با سیاستت یکی است
