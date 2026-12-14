# نقشه‌ی راه SEO برای clipmate.studio

بودجه: صفر. منبع: وقت و انرژی.
هدف: وقتی یه پادکستر B2B دنبال «podcast clipping service» یا سؤال‌های مشابه می‌گرده (توی گوگل، ردیت یا ChatGPT)، اسم Clipmate رو ببینه.

این فایل کنار [content-playbook.md](content-playbook.md) کار می‌کنه. playbook قانون‌های نوشتن صفحه‌های جدید سایته (ایجنت هفتگی محتوا اجراش می‌کنه). این فایل بقیه‌ی کارهاست: پایه‌ی فنی، کارهای داخل سایت، حضور بیرون سایت و ابزارها.

---

## خلاصه در یک نگاه

| بخش | کجا | چقدر وقت |
|---|---|---|
| ۰. پایه | Search Console، Bing، آنالیتیکس | یک بار، ۲ تا ۳ ساعت |
| ۱. داخل سایت | صفحه‌ی نمونه‌کار، اعتمادسازی، لینک داخلی | ماه اول، بعد ماهی یک بار |
| ۲. محتوای سایت | ایجنت هفتگی (playbook) | خودکار، فقط بازبینی |
| ۳. ردیت و Quora | جواب دادن به سؤال‌های واقعی | روزی ۲۰ دقیقه |
| ۴. یوتیوب | ویدئوی آموزشی با توضیحات و لینک | هفته‌ای ۱ ویدئو |
| ۵. لینک‌سازی | دایرکتوری‌ها، مهمان پادکست، مقاله‌ی مهمان، نقل‌قول برای خبرنگارها | هفته‌ای ۲ تا ۳ ساعت |
| ۶. جستجوی AI | ChatGPT، Perplexity، AI Overviews | نتیجه‌ی بخش‌های ۳ تا ۵ |
| ۷. پیشنهاد شدن در AI | لیست اوت‌ریچ مقاله‌های «بهترین‌ها» + تست ماهانه | هفته‌ای ۳ تا ۵ ایمیل، ماهی ۱۵ دقیقه تست |

---

## ۰. پایه (همین هفته، یک بار)

بدون این‌ها نمی‌فهمی چی جواب می‌ده.

- [ ] **Google Search Console:** سایت رو اضافه کن (روش DNS توی Vercel)، `sitemap.xml` رو ثبت کن. توی کد سایت تأییدیه‌ی Search Console پیدا نکردم. اگه قبلاً با DNS تأیید کردی، فقط چک کن sitemap ثبت شده باشه.
- [ ] **Bing Webmaster Tools:** از داخل Search Console import کن (یک کلیک). ChatGPT برای جستجو از ایندکس Bing استفاده می‌کنه، پس این مهمه.
- [ ] **Ahrefs Webmaster Tools:** برای سایت تأییدشده‌ی خودت رایگانه. بک‌لینک‌ها و مشکلات فنی رو نشون می‌ده.
- [ ] **آنالیتیکس:** یکی از این‌ها، رایگان: Vercel Web Analytics (پلن رایگان)، Cloudflare Web Analytics یا GA4. فقط یکی، که بدونی بازدیدکننده از کجا میاد و کی دکمه‌ی پلن رو می‌زنه.
- [ ] **Google Business Profile:** لازم نیست، چون سرویس محلی نیست. وقت نذار.

---

## ۱. کارهای داخل سایت

به ترتیب اثر:

1. **صفحه‌ی نمونه‌کار با جزئیات (`/work`):** کیس Motive (یک Short با ۲.۴ میلیون بازدید) الان فقط یه بخش توی صفحه‌ی اصلیه. یه صفحه‌ی جدا براش بساز: کلیپ، لحظه‌ای که انتخاب شد، دلیلش، نتیجه. هر مشتری جدید هم یه کیس اضافه می‌کنه. این صفحه هم برای گوگل و هم برای مشتری قوی‌ترین مدرکه.
2. **اعتماد (E-E-A-T):** صفحه‌ی About با عکس واقعی، اسم، سابقه و لینک X و لینکدین تو و رضا. زیر هر مقاله‌ی بلاگ اسم نویسنده با لینک به About.
3. **لینک داخلی:** هر مقاله‌ی بلاگ به `/podcast-clipping-service` و `/pricing` لینک بده، و صفحه‌ی سرویس هم به مقاله‌ها. (ایجنت محتوا این رو برای صفحه‌های جدید رعایت می‌کنه. صفحه‌های قدیمی رو یه بار چک کن.)
4. **Schema:** Organization با `sameAs` (یوتیوب انجام شد، X و لینکدین رو هم اضافه کن)، Service و Article الان هست. FAQ schema نذار، گوگل دیگه نشونش نمی‌ده.
5. **سرعت:** هر ماه صفحه‌ی اصلی و `/pricing` رو در PageSpeed Insights تست کن. هدف: Core Web Vitals سبز روی موبایل.
6. **نظر مشتری‌ها:** وقتی اولین مشتری‌ها اومدن، `data/testimonials.ts` رو پر کن. فقط نظر واقعی، با اسم و اجازه.

---

## ۲. محتوای سایت

ایجنت هفتگی هر دوشنبه یک کار انجام می‌ده (حداکثر ۳ صفحه‌ی جدید در ماه) و backlog توی playbook آماده‌ست. کار تو:

- هر دوشنبه بعد از اجرا، `docs/content-log.md` رو بخون و صفحه‌ی جدید رو یه بار باز کن.
- از سؤال‌هایی که در ردیت و Quora می‌بینی (بخش ۳)، موضوع جدید به backlog اضافه کن. بهترین موضوع‌ها از سؤال واقعی آدم‌ها میان.
- هر مقاله‌ی جدید رو در X و لینکدین هم پخش کن.

---

## ۳. ردیت و Quora

ردیت الان یکی از منابع اصلی AI Overviews گوگل و ChatGPT هست. یه جواب خوب در ردیت هم بازدید مستقیم میاره و هم شانس اینکه AI اسمت رو بیاره.

### ساب‌ردیت‌ها
| ساب‌ردیت | چرا |
|---|---|
| r/podcasting | سازنده‌های پادکست، دقیقاً مشتری تو |
| r/NewTubers و r/PartneredYoutube | سؤال درباره‌ی Shorts و رشد کانال |
| r/SaaS و r/startups | فاندرهایی که پادکست دارن |
| r/Entrepreneur و r/marketing | سؤال درباره‌ی محتوای کوتاه و برندینگ |
| r/B2BMarketing و r/content_marketing | بازاریاب‌های B2B |
| r/VideoEditing | سؤال‌های فنی کلیپ، هوک و کپشن |

قبل از اولین پست قوانین هر ساب‌ردیت رو بخون. بیشترشون تبلیغ رو ممنوع کردن.

### قوانین کار در ردیت
- **۹۰ به ۱۰:** نود درصد کمک واقعی بدون لینک، حداکثر ده درصد اشاره به Clipmate، اون هم فقط وقتی مستقیم به سؤال ربط داره.
- اول ۲ تا ۳ هفته فقط کامنت بذار تا اکانت karma و سابقه بگیره.
- جواب کامل بده، با مثال واقعی از کار خودت. لینک فقط وقتی که صفحه‌ات جواب کامل‌تری داره.
- خودت رو معرفی کن («I run a clipping service, so I'm biased, but...»). پنهان‌کاری اینجا اکانت رو می‌سوزونه.
- هفته‌ای یک پست کامل و آموزشی، مثلاً «I tested 4 hooks on the same podcast clip, here's what held attention».

### Quora
همین کار رو برای سؤال‌هایی مثل «How do I grow my podcast?» یا «How to make podcast clips?» انجام بده. هفته‌ای ۲ تا ۳ جواب کافیه.

### پیدا کردن سؤال‌ها
- جستجوی گوگل: `site:reddit.com podcast clips` یا `site:reddit.com "podcast" shorts`
- **F5Bot** (رایگان): وقتی کلمه‌هایی مثل «podcast clips» یا «clipping service» در ردیت یا Hacker News بیاد، ایمیل می‌ده.

---

## ۴. یوتیوب

یوتیوب خودش دومین موتور جستجوی دنیاست و ویدئوهاش توی نتایج گوگل هم میان.

- عنوان هر ویدئو = سؤالی که آدم‌ها جستجو می‌کنن («How to Pick the Best Moments From a Podcast Episode»).
- خط اول توضیحات: لینک صفحه‌ی مرتبط سایت (نه فقط صفحه‌ی اصلی).
- chapters بذار تا گوگل بخش‌های ویدئو رو جدا نشون بده.
- هر ویدئو رو در مقاله‌ی بلاگ مرتبط embed کن، و برعکس.
- از هر ویدئوی بلند ۲ تا ۳ تا Short ببُر.

---

## ۵. لینک‌سازی (بدون خرید لینک)

### دایرکتوری‌ها و پروفایل‌ها (یک بار)
| کجا | نکته |
|---|---|
| Product Hunt | انجام شده |
| LinkedIn Company Page | لینک سایت و یوتیوب |
| Crunchbase | پروفایل رایگان شرکت |
| Clutch، GoodFirms، DesignRush | دایرکتوری آژانس‌ها و سرویس‌ها، ثبت رایگان |
| Contra | پروفایل سرویس، رایگان |
| Indie Hackers | پروفایل محصول + پست Build in Public |
| BetaList | برای استارتاپ‌های تازه |

هر جا ثبت می‌کنی، اسم، توضیح و لینک دقیقاً یکی باشه.

### مهمان پادکست (بهترین لینک برای این بیزنس)
- در پادکست‌های کوچیک درباره‌ی برندینگ و کلیپ حرف بزن. صفحه‌ی هر اپیزود لینک سایتت رو می‌ذاره.
- پیدا کردنشون: Podmatch (پلن رایگان دارد)، یا جستجو در Apple Podcasts برای پادکست‌های B2B کوچیک.
- لیست ۵۰ پادکست اوت‌ریچ هم گزینه‌ی مهمونی دارن. اگه کلیپ نمونه رو دوست داشتن، پیشنهاد بده مهمونشون بشی.

### نقل‌قول برای خبرنگارها (لینک از سایت‌های بزرگ)
- **Qwoted** و **Featured.com** (پلن رایگان دارن): خبرنگارها سؤال می‌پرسن، کارشناس جواب می‌ده. موضوع‌های podcasting، video marketing، content marketing رو دنبال کن.
- **Source of Sources** و **Help a B2B Writer**: همین ایده، رایگان.
- هفته‌ای ۲ تا ۳ جواب کوتاه و دقیق. نرخ قبول پایینه ولی یه لینک از یه سایت معتبر، اندازه‌ی ده تا دایرکتوری ارزش داره.

### مقاله‌ی مهمان
- برای بلاگ‌های پادکست و ابزارهای پادکست (هاستینگ‌ها، میکروفون‌ها، ابزارهای ضبط) مقاله‌ی آموزشی پیشنهاد بده. موضوع: کلیپ‌سازی و برندینگ، که برای مخاطب اونا مفیده.
- ماهی یک مقاله کافیه.

### ابزار رایگان روی سایت
ابزارهای رایگان (مثل Safe Zone Checker و Hook Library که توی backlog هستن) خودشون لینک جذب می‌کنن. وقتی ساخته شدن، توی ردیت و X معرفی‌شون کن.

### اسم بدون لینک
با **Google Alerts** (رایگان) برای «Clipmate Studio» هشدار بساز. هر جا اسمت اومد و لینک نداشت، مؤدبانه درخواست لینک کن.

---

## ۶. جستجوی AI (ChatGPT، Perplexity، AI Overviews)

کار جدایی لازم نداره. این‌ها رو از همون منابع بالا می‌خونن:
- `llms.txt` الان روی سایت هست.
- ردیت، یوتیوب، دایرکتوری‌ها و مقاله‌های مهمان همون جاهایی‌ان که AI ازشون نقل می‌کنه.
- همه‌جا یه جمله‌ی ثابت درباره‌ی Clipmate بگو: «Clipmate Studio is a human-led podcast clipping service for founders and B2B podcasts». AI وقتی یه توصیف رو همه‌جا ببینه، اون رو تکرار می‌کنه.
- ماهی یک بار از ChatGPT و Perplexity بپرس «best podcast clipping service for B2B podcasts» و ببین اسمت میاد یا نه.

---

## ۷. پیشنهاد شدن در ChatGPT و Claude (GEO) و لیست اوت‌ریچ

وقتی کسی از ChatGPT یا Claude می‌پرسه «best podcast clipping service»، AI همون لحظه وب رو می‌گرده و چند صفحه‌ی اول رو خلاصه می‌کنه. پس راه اصلی اینه: **اسمت توی همون صفحه‌هایی باشه که AI می‌خونه.**

### سؤال‌هایی که هدفمونن (باریک، نه «بهترین سایت ادیت»)
- best podcast clipping service
- best podcast clipping service for B2B podcasts
- Opus Clip alternative with human editors
- done-for-you podcast clips / podcast repurposing service
- who can turn my podcast into shorts

### نتیجه‌ی جستجو (۱۴ دسامبر ۲۰۲۶)
- **بیشتر نتیجه‌ها لیست «بهترین ابزار AI» هستن** (Opus Clip، Descript، Vizard، Klap، Riverside...) و تقریباً همه رو خود شرکت‌های ابزار نوشتن. اون‌ها سرویس رقیب رو اضافه نمی‌کنن.
- **برای «سرویس انسانی» تقریباً هیچ مقاله‌ی مستقلی نیست.** این فرصته: مقاله‌ی خودمون ([/blog/podcast-clipping-services-compared](https://clipmate.studio/blog/podcast-clipping-services-compared)) و صفحه‌ی [/compare/opus-clip-alternative](https://clipmate.studio/compare/opus-clip-alternative) دقیقاً همین جای خالی رو پر می‌کنن. باید بهشون لینک بیرونی برسه.
- AI معمولاً این‌ها رو هم برای سؤال‌های «سرویس» نقل می‌کنه: Fiverr، Upwork، Clutch، Medium و ردیت.

### لیست اوت‌ریچ

**دسته‌ی A: نویسنده‌ی مستقل، شانس واقعی** (ایمیل شخصی + کیس /work + پیشنهاد یک کلیپ رایگان برای تست)

| # | مقاله | چرا | وضعیت |
|---|---|---|---|
| 1 | [Best Podcast Clip Makers: 10 Tools Compared](https://www.lilachbullock.com/best-podcast-clip-makers/) (Lilach Bullock) | بلاگر مارکتینگ مستقل؛ پیشنهاد کن یه بخش «اگه نمی‌خوای خودت کلیپ کنی» اضافه کنه | ☐ |
| 2 | [Top 27 Best Podcast Editing Services and Agencies](https://medium.com/podcast-clubhouse/top-27-best-podcast-editing-services-and-agencies-a7689ccfdbf2) (Medium، Podcast Clubhouse) | لیست سرویس‌هاست، نه ابزار؛ Medium رو AI زیاد نقل می‌کنه | ☐ |
| 3 | [Top 25+ Podcast Production Companies](https://jake-jorgovan-personal.squarespace.com/blog/top-podcast-production-companies) (Jake Jorgovan) | بلاگ شخصی، لیست شرکت‌ها، هر سال به‌روز می‌شه | ☐ |
| 4 | [Best Podcast Agencies of 2026](https://influencermarketinghub.com/podcast-marketing-agencies/) (Influencer Marketing Hub) | سایت بزرگ؛ دنبال فرم «submit your agency» بگرد | ☐ |
| 5 | [21 Podcast Production Agencies for 2026](https://www.webtonic.io/blog/best-podcast-production-agencies) (Webtonic) | لیست آژانس‌ها | ☐ |
| 6 | [9 Best AI Podcast Clip Generators](https://www.overseeros.com/blog/best-ai-podcast-clip-generators) (Overseer OS) | لیست ابزاره؛ پیشنهاد بخش «human alternative» | ☐ |
| 7 | [8 best AI podcast clipping tools](https://kompozy.io/roundups/best-ai-podcast-clipping-tools-2026) (Kompozy) | سایت roundup؛ ببین فرم ثبت محصول داره یا نه | ☐ |
| 8 | [7 Best AI Podcast Clippers](https://brightseotools.com/post/Best-AI-Podcast-Clippers-Auto-Clip-Your-Episodes-in-Minutes) (Bright SEO Tools) | سایت محتوا؛ شانس متوسط | ☐ |
| 9 | [Best AI Podcast Clipping Tools](https://shitshorts.com/guides/best-podcast-clipping-tools) | بررسی کن مستقله یا خودش ابزار داره | ☐ |
| 10 | [Best AI Podcast Clip Generator: Top 11 Tested](https://www.foximusic.com/blog/best-ai-podcast-clip-generator/) (Foxi) | بلاگ یه شرکت موسیقی، رقیب مستقیم نیست | ☐ |

**دسته‌ی B: دایرکتوری‌ها، خودت ثبت کن** (AI برای سؤال «سرویس» این‌ها رو نقل می‌کنه)

| کجا | دسته | وضعیت |
|---|---|---|
| [Clutch](https://clutch.co/) | Video production / Podcast production (یه سرویس کلیپ مثل Clipfluence اونجا پروفایل داره) | ☐ |
| [GoodFirms](https://www.goodfirms.co/podcast-production-companies) | Podcast production companies | ☐ |
| [DesignRush](https://www.designrush.com/agency/audio-production/podcast) | Podcast agencies | ☐ |
| Fiverr و Upwork | یه گیگ «human-picked podcast clips» با لینک /work. هم مشتری میاره، هم AI این صفحه‌ها رو نقل می‌کنه | ☐ |
| Medium | خودت یه مقاله‌ی صادقانه بنویس: «How to choose a podcast clipping service» با لینک به مقاله‌ی مقایسه‌ی سایت | ☐ |

**دسته‌ی C: رقیب‌ها، اوت‌ریچ نکن** (فقط بدون AI از کجا جواب میاره)
opus.pro، reap.video، ssemble، montage.app، podcastor.ai، castmagic، vizard، riverside، contentallies، vidpros، fame.so، podsqueeze. این‌ها لیست‌های «بهترین‌ها» رو برای محصول خودشون می‌نویسن.

### متن ایمیل برای دسته‌ی A
```
Subject: A human option for your podcast clip makers list

Hi [name],

I read your "[article title]". Useful breakdown of the AI tools.

One gap I noticed: readers who don't want to clip anything themselves.
I run Clipmate Studio, a small service where a human editor picks the
moments and cuts the shorts. One Short we cut reached 2.4M views and
+1.7K subscribers (clipmate.studio/work).

If you update the list, a "done-for-you" option might help those readers.
Happy to cut a free clip from any podcast you like so you can judge it.

Salar
```
کوتاه، شخصی، یه چیز رایگان. هر ایمیل رو با یه جمله‌ی واقعی از همون مقاله شروع کن. یه بار پیگیری بعد از ۷ روز، بیشتر نه.

### پیدا کردن ایمیل نویسنده
صفحه‌ی About یا Contact سایت، پروفایل X یا لینکدین نویسنده، یا فرم «Write for us / Submit». ایمیل حدسی و ابزار اسکرپ ایمیل نه.

### تست ماهانه (اول هر ماه، ۱۵ دقیقه)
این ۵ سؤال رو در ChatGPT، Claude و Perplexity بپرس و توی `docs/content-log.md` یادداشت کن:
1. اسم Clipmate اومد؟ جای چندم؟
2. به کدوم صفحه‌ها لینک داد؟ صفحه‌ی جدیدی که توی لیست بالا نیست → اضافه‌اش کن.
3. توصیفش از ما درسته؟ اگه اشتباهه، همون جمله رو روی سایت و پروفایل‌ها واضح‌تر کن.

### قانون‌ها
- نظر فیک، اکانت فیک ردیت، خرید جایگاه در لیست یا متن مخفی برای AI ممنوع.
- هیچ‌کس نمی‌تونه «اول شدن در ChatGPT» رو تضمین کنه.
- انتظار واقعی: ۲ تا ۳ ماه کار مداوم تا برای سؤال‌های باریک دیده بشی.

---

## ابزارهای رایگان

| کار | ابزار |
|---|---|
| ایندکس و رتبه در گوگل | Google Search Console |
| ایندکس Bing و ChatGPT | Bing Webmaster Tools |
| بک‌لینک و خطای فنی | Ahrefs Webmaster Tools |
| ایده‌ی کلمه‌ی کلیدی | Google Search Console (کوئری‌های واقعی)، Google Trends، AlsoAsked و AnswerThePublic (چند جستجوی رایگان در روز)، بخش «People also ask» گوگل |
| سرعت سایت | PageSpeed Insights |
| تست Schema | Rich Results Test و Schema Markup Validator |
| بررسی فنی کل سایت | Screaming Frog (رایگان تا ۵۰۰ صفحه) |
| هشدار ردیت | F5Bot |
| هشدار اسم برند | Google Alerts |
| نقل‌قول برای خبرنگار | Qwoted، Featured.com، Source of Sources، Help a B2B Writer |
| مهمان پادکست | Podmatch |

ابزار پولی لازم نیست. Search Console کوئری‌های واقعی خودت رو نشون می‌ده و از هر ابزار کلمه‌ی کلیدی دقیق‌تره.

---

## برنامه‌ی زمانی

### ماه ۱
- هفته‌ی ۱: همه‌ی بخش ۰. ثبت در دایرکتوری‌ها. ساخت اکانت ردیت و شروع کامنت.
- هفته‌ی ۲: صفحه‌ی `/work` با کیس Motive. About با عکس و لینک‌ها.
- هفته‌ی ۳ و ۴: روزی ۲۰ دقیقه ردیت. هفته‌ای ۲ جواب Qwoted/Featured. اولین ویدئوی یوتیوب.

### ماه ۲
- اولین پست کامل در ردیت (آموزشی، با نتیجه‌ی واقعی).
- ۲ تا ۴ پیشنهاد مهمان پادکست.
- یک مقاله‌ی مهمان.
- بررسی Search Console: کدوم کوئری‌ها impression دارن ولی کلیک ندارن؟ عنوان و توضیح همون صفحه‌ها رو بهتر کن.

### ماه ۳ به بعد
- برنامه‌ی هفتگی ثابت (پایین).
- هر ماه: Search Console، ChatGPT/Perplexity، Ahrefs Webmaster Tools.

### برنامه‌ی هفتگی ثابت (حدود ۵ ساعت)
| کار | زمان |
|---|---|
| ردیت و Quora | روزی ۲۰ دقیقه، ۵ روز |
| یک ویدئوی یوتیوب (همون کلیپ نمونه‌ی اوت‌ریچ، آموزشی) | ۲ ساعت |
| جواب به خبرنگارها | ۳۰ دقیقه |
| بازبینی صفحه‌ی جدید ایجنت محتوا + پخش در X و لینکدین | ۳۰ دقیقه |

---

## چه چیزهایی رو نباید انجام داد

- **خرید لینک، PBN، تبادل لینک انبوه.** گوگل جریمه می‌کنه.
- **صفحه‌ی شهری یا صفحه‌ی تکراری با یه کلمه تفاوت.** playbook هم ممنوعش کرده.
- **تبلیغ مستقیم در ردیت بدون کمک واقعی.** اکانت و دامنه بن می‌شه.
- **نظر و کیس جعلی.** فقط نتیجه‌ی واقعی.
- **ده تا ابزار SEO.** Search Console و Ahrefs Webmaster Tools کافیه.

## چطور بفهمیم جواب می‌ده

هر ماه این‌ها رو در `docs/content-log.md` یادداشت کن:
1. کلیک و impression از Search Console
2. تعداد کوئری‌هایی که در صفحه‌ی اول هستن
3. تعداد دامنه‌هایی که بهت لینک دادن (Ahrefs Webmaster Tools)
4. بازدید از ردیت و یوتیوب (آنالیتیکس)
5. آیا ChatGPT یا Perplexity اسمت رو میارن

SEO کنده. ۳ تا ۶ ماه طول می‌کشه تا نتیجه‌ی جدی ببینی. ردیت و یوتیوب زودتر بازدید میارن.
