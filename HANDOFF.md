# راهنمای تحویل پروژهٔ اطلس معانی
سایت: https://hossein-shirian.github.io/atlas-e-maani/
اپ اندروید: با PWABuilder از همین سایت ساخته شده (TWA)؛ تغییرات سایت APK تازه نمی‌خواهد.

## فایل‌های مخزن atlas-e-maani
- index.html: ظاهر و منطق اصلی (جست‌وجو، مخزن شخصی، پشتیبان، اشتراک تصویر، مضامین و پیشنهاد AI، راهنما)
- offline.js: محتوای آفلاین و مطالعه، دانلود همه، جست‌وجوی آفلاین، زبانه‌های نویسنده‌ها با ترتیب اهمیت، علاقه‌مندی‌ها، فال حافظ، دکمهٔ بازگشت
- music.js: شعر و موسیقی، خوانش‌ها و پخش هم‌زمان، شاعران/نویسندگان، خوانش من، یادداشت
- sw.js, manifest.webmanifest, icon-192.png, icon-512.png, hero-bg.jpg, README.md
- .github/workflows/epub.yml: دریافت epubها و ساخت epub/list.json (اجرای دستی؛ بعدش یک Commit دستی برای انتشار)
- epub/: متن‌ها
مخزن دوم hossein-shirian.github.io: .nojekyll و .well-known/assetlinks.json

## داده‌های روی گوشی (نام‌ها را تغییر ندهید)
- IndexedDB «atlas-epub» (انبارهای p و m)
- localStorage: atlas_favorites, atlas_hidden_traits, atlas_poets و داده‌های مخزن شخصی

## نکته‌ها
- offline.js درخواست‌های api.ganjoor.net را رهگیری می‌کند و با توابع داخل index.html (window.atlas...) کار می‌کند؛ هر دو را با هم بررسی کنید.
- پس از تغییر offline.js یا music.js عدد ?v= همان فایل را در index.html زیاد کنید.
- بیشتر امکانات اخیر روی گوشی به‌طور کامل آزمایش رسمی نشده‌اند.
- اجرای دوبارهٔ epub.yml فهرست را فقط از گنجور می‌سازد؛ منابع دستی را حذف می‌کند.
- keystore، رمزها و کلیدهای API هرگز در مخزن یا گفت‌وگو قرار نگیرند.
- redesign.js: چیدمان تازهٔ صفحهٔ اصلی (ردیف ابزار، جست‌وجو، کارت شاعران)؛ پس از تغییر، عدد ?v= آن را در index.html زیاد کنید.
- lame.min.js (lamejs 1.2.1): ساخت MP3 از «خوانش من».
- صفحهٔ شاعر و دکمهٔ بازگشت: redesign.js و offline.js (window.atlasBack). راهنمای داخل سایت در index.html است.
- extras.js: علاقه‌مندی و یادداشت موسیقی، خوانشگران دلخواه، تنظیمات در پشتیبان JSON، مرتب‌سازی مخزن و نتایج.

## افزوده‌های ۲۹ دسامبر ۲۰۲۶
- فایل‌های دیگر: shajarian.js و shajarian.json (خوانندهٔ محبوب).
- ترتیب بارگذاری: offline، extras، music، redesign، shajarian.
- `atlasPick.lines` و `saveBtns`: مصرع‌های انتخاب‌پذیر و دکمه‌های گزیده/شعر کامل.
- `atlasFav.tools` و `atlasPoemTools`: پسند، کپی، ارسال، خوانش و یادداشت.
- `atlasUp`: دکمهٔ بازگشت به بالا. `atlasMusicFor`: دکمهٔ موسیقی مرتبط.
- هایلایت جست‌وجوی موسیقی: `mark()` و `hits` در music.js.
- دسته‌بندی کتاب‌ها: نگاشت `BOOK` در تابع `read` در offline.js.
- localStorage دیگر: atlas_notes. تغییر در ساختار داده‌ها بدون مهاجرت ممنوع.
- پس از تغییر هر فایل js عدد `?v=` آن، و در sw.js نام کش (اکنون atlas-v22) را بالا ببرید.
- هنوز با دادهٔ واقعی آزمایش نشده: دسته‌بندی آثار، هایلایت موسیقی، دکمهٔ موسیقی مرتبط.
