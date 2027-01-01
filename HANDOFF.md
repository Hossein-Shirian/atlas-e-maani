# راهنمای تحویل پروژهٔ اطلس معانی
سایت: https://hossein-shirian.github.io/atlas-e-maani/
اپ اندروید: با PWABuilder از همین سایت (TWA)؛ تغییرات سایت APK تازه نمی‌خواهد.

## فایل‌ها
- index.html: ظاهر و منطق اصلی، مخزن شخصی، انتخاب مصرع و بیت، راهنما
- redesign.js: صفحهٔ اصلی و جابه‌جایی صفحه‌ها (atlasBack، atlasHome)
- podcasts.js: پادکست‌های مرتبط (جست‌وجوی اپل و پیوند کست‌باکس)
- crumbs.js: مسیرنمای بالای صفحه‌ها (box.atlasTrail)
- offline.js: محتوای آفلاین، آثار شاعران (atlasOpenPoet با نشانی شعر)، فال، دکمهٔ بازگشت گوشی
- music.js: شعر و موسیقی، خوانش‌ها، پخش، لیست خوانندگان، جست‌وجوی بیت، پیوند به آثار
- extras.js: پسند و یادداشت، خوانشگران دلخواه، پشتیبان، دربارهٔ ما، دکمهٔ صفحهٔ اصلی، استایل لمس مصرع
- shajarian.js و shajarian.json: خوانندهٔ محبوب و آثار شجریان
- sw.js، manifest.webmanifest، lame.min.js، آیکون‌ها
- epub.yml و کتاب‌ها: در مخزن atlas-epub (پایین را ببینید)
- proverbs.js: ضرب‌المثل‌ها (کلید atlas_proverbs)
- searchhelp.js: پیشنهاد دانلود یا جست‌وجوی آنلاین وقتی نتیجه‌ای نیست (window.atlasOnline)
- .github/workflows/khosousi.yml: ساخت khosousi.json از کانال یوتیوب khosousii (اجرای دستی)
- مخزن دوم hossein-shirian.github.io: .nojekyll و .well-known/assetlinks.json

## داده‌های روی گوشی (نام‌ها بدون مهاجرت تغییر نکنند)
- IndexedDB: atlas-epub، و انبار atlas-golha (موسیقی و خوانش‌ها)
- localStorage: atlas_favorites، atlas_hidden_traits، atlas_poets، atlas_notes، atlas_reciters، atlas_musicfav، atlas_fav_singers، atlas_view4، atlas_per، atlas_music_size، atlas_kh_* و داده‌های مخزن

## هنگام تغییر
- عدد ?v= فایل تغییرکرده در index.html و نام کش در sw.js (اکنون atlas-v91) بالا برود.
- دو بار بستن و باز کردن اپ برای دیدن نسخهٔ تازه.

## محدودیت‌ها
- khosousi.com در کادر باز نمی‌شود؛ ویدیو با تطبیق نام انتخاب می‌شود و گاهی اشتباه است.
- جست‌وجوی خوانندگان دیگر از API گنجور است و اینترنت می‌خواهد؛ «مضمون» بر پایهٔ واژه است.
- بسیاری از تغییرها روی گوشی واقعی و با دادهٔ زندهٔ گنجور آزمایش نشده‌اند.

## قانون حفظ داده‌های کاربر (در هر تغییر رعایت شود)
- نام پایگاه‌ها و کلیدها عوض یا حذف نشود: atlas-myvoice، atlas-golha، atlas-epub، atlas-backup و همهٔ کلیدهای localStorage که با atlas_ شروع می‌شوند.
- تغییر ساختار داده فقط با تبدیل دادهٔ قبلی؛ هیچ دادهٔ موجودی پاک یا بازنویسی نشود.
- هر دادهٔ شخصی تازه به backup.js (پشتیبان و بازیابی) اضافه شود.
- پیش از انتشار: با داده‌های نسخهٔ قبلی آزمایش شود.

## وضعیت فعلی رابط (۱۴۰۵/۱۰/۱۱)
- نوار بالا (redesign.js) یک ردیف شش‌تایی: تنظیمات، مخزن شخصی، شعر و موسیقی، دفتر کار من (window.atlasDesk در desk.js)، پسندها، سرگرمی. دفتر کار من حذف نشود.
- مخزن شخصی (extras.js): صفحهٔ اصلی / ثبت شعر / ابزار و تنظیمات.
- یادداشت‌ها: پنجرهٔ بازشو (window.atlasNotes).
- کارت‌های مخزن و جست‌وجو هر دو کلاس ganjoor-result-card دارند.
- ترتیب زیر شعر: خوانش‌های گنجور، آواز و موسیقی، پادکست‌ها.
- نام‌های رابط: «پسندها» و «همرسانی» (کلیدهای ذخیره تغییر نکرده‌اند).
- تحویل تغییرات: فقط فایل‌های تغییرکرده در zip.
- پشتیبان (backup.js): دو فایل light و heavy؛ هر دو با همان «برگرداندن» ادغام می‌شوند. کلید تازه: atlas_backed_heavy.
- فایل light متن شعرهای ضبط/دانلودشده (golha.texts) و voiceTexts (فقط برای نگهداری متن) را هم دارد.
- آفلاین (therapy.js): openFull اول محیط کامل اپ؛ کارت آماده‌سازی فقط وقتی هیچ کتابی دانلود نشده.
- ai.js: Gemini/DeepSeek/OpenAI (window.atlasAI)، کلیدها در atlas_e_maani_ai_v1.keys و خارج از پشتیبان.
- AI: رایگان Gemini→Groq→OpenRouter، پولی DeepSeek/OpenAI. دکمهٔ .ai-open زیر ابزارهای شعر.
- AI: فقط Gemini پیش‌فرض؛ بقیه با تیک (cfg.on)؛ AI+ در cfg.custom.
- در هر انتشار: شمارهٔ C در sw.js و APP_VERSION در index.html را بالا ببر.

## کتاب‌های epub (مخزن جدا)
- پوشهٔ epub/ و ساختنش (epub.yml) در مخزن Hossein-Shirian/atlas-epub است.
- سایت آن‌ها را از ../atlas-epub/epub/ می‌خواند (همان دامنه)؛ GitHub Pages آن مخزن باید روشن بماند.

## جابه‌جایی epubها (۱۴۰۵/۱۰/۱۲)
- علت: ZIP مخزن اصلی حدود ۱۰۰ مگابایت بود.
- مخزن atlas-epub: پوشهٔ epub/ (با list.json)، epub.yml (get-epubs: دانلود دوباره از epub.ganjoor.net و بازنویسی list.json)، copy-epub.yml (فقط برای انتقال یک‌باره بود؛ دیگر اجرا نشود).
- مسیر در offline.js: ../atlas-epub/epub/ . در اجرای محلی باید پوشهٔ atlas-epub کنار پوشهٔ سایت باشد.
- راهنمای کوچ: MIGRATION.md
