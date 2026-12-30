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
- .github/workflows/epub.yml: ساخت epub/ (اجرای دستی؛ منابع دستی را حذف می‌کند)
- .github/workflows/khosousi.yml: ساخت khosousi.json از کانال یوتیوب khosousii (اجرای دستی)
- مخزن دوم hossein-shirian.github.io: .nojekyll و .well-known/assetlinks.json

## داده‌های روی گوشی (نام‌ها بدون مهاجرت تغییر نکنند)
- IndexedDB: atlas-epub، و انبار atlas-golha (موسیقی و خوانش‌ها)
- localStorage: atlas_favorites، atlas_hidden_traits، atlas_poets، atlas_notes، atlas_reciters، atlas_musicfav، atlas_fav_singers، atlas_view4، atlas_per، atlas_music_size، atlas_kh_* و داده‌های مخزن

## هنگام تغییر
- عدد ?v= فایل تغییرکرده در index.html و نام کش در sw.js (اکنون atlas-v49) بالا برود.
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
