# هدية — صفحات بتتقلب

موقع هدية على ٦ صفحات بتتقلب بالسحب: ظرف ← جواب على ورق بمهر ← فيلم صور ← أغنية ← خانة تكتب فيها ← طريق وسطر رومانسي. واجهة الموقع كلها بالإنجليزي، والرسالة والسطر الأخير بالعربي.

## إزاي تغيّر الكلام

كل حاجة في ملف **`content.json`** في نفس الفولدر. عدّل القيم واحفظ، وحدّث الصفحة.

| الحقل | المعنى |
|---|---|
| `pageTitle` | عنوان الصفحة في المتصفح |
| `envelopeScript` | الكلمة المائلة تحت الظرف |
| `envelopeButton` | نص زرار الظرف |
| `letterTitle` | عنوان الجواب (زي `my fav person`) |
| `letterBody` | نص الرسالة. كل سطر جديد = سطر جديد على الورق |
| `letterBodyPlain` | نفس الرسالة من غير إيموجي (محفوظة) |
| `letterBodyAlt` | الرسالة القديمة (قبل الترتيب) — محفوظة عشان ترجّعها لو حبيت، انقل نصها في `letterBody` |
| `filmTitle` | عنوان صفحة الصور |
| `filmNote` | السطر الصغير تحت الفيلم |
| `filmButton` | زرار «اسمع أغنيتنا» |
| `photos` | صور الفيلم: كل عنصر فيه `src` (مكان الصورة) و `caption` (سطر صغير، سيبه فاضي لو مش عايزه) |
| `songTitle` | عنوان صفحة الأغنية |
| `songName` | اسم الأغنية |
| `songArtist` | اسم صاحب الأغنية |
| `songHint` | السطر اللي تحت الأسطوانة |
| `music` | ملف الأغنية أو لينك mp3 مباشر |
| `noteTitle` | عنوان صفحة الكومنت (إنجليزي) |
| `noteSub` | السطر اللي تحت العنوان |
| `notePlaceholder` | النص اللي بيظهر جوه خانة الكتابة |
| `noteButton` | نص زرار الإرسال |
| `noteEmptyHint` | التنبيه اللي بيظهر لو الخانة فاضية |
| `contactPhone` | رقم واتساب اللي بتوصل عليه الرسالة (أرقام بس، بكود الدولة ومن غير +) |
| `counterFormat` | شكل عدّاد الصفحات، الافتراضي `{n} / {total}` |
| `mapLine` | السطر اللي في صفحة الطريق |
| `againLabel` | نص زرار الرجوع من الأول |
| `credit` | سطر حقوق الأغنية |

لو الملف ناقص أو فيه غلط، الصفحة بتشتغل بالقيم الافتراضية اللي جوه `app.js`.

## الصور

حط ملفات الصور في فولدر `photos/` وحدّث ليستة `photos` في `content.json`. أحسن مقاس طولي (حوالي ٤٨٠×٦٠٠) عشان الصورة تطلع في الفيلم من غير قص غريب. الصور الحالية صور عامة مؤقتة (رخصة CC0) لحد ما تحط صورك.

## الملفات

- `index.html` — الصفحات
- `styles.css` — الشكل والألوان والأنيميشن
- `app.js` — القراءة من `content.json`، التنقل، الصور، الأغنية
- `content.json` — كل الكلام والصور
- `photos/` — صور الفيلم
- `music-christmas.mp3` — «Silent Night» بيانو، Kevin MacLeod (incompetech.com)، رخصة CC BY 3.0

### مصادر الصور (CC0 1.0)

- `photos/p1.jpg` — Ylanite Koppens — stocksnap.io/photo/christmas-tree-ISKYIY7QC9
- `photos/p2.jpg` — rawpixel.com — rawpixel.com/image/5963612
- `photos/p3.jpg` — rawpixel.com — rawpixel.com/image/6028974
- `photos/p4.jpg` — rawpixel.com — rawpixel.com/image/6027379
- `photos/p5.jpg` — rawpixel.com — rawpixel.com/image/5905072
- `photos/p6.jpg` — Alina Kakshapati — wordpress.org/photos/photo/25668cbcad

رخصة CC0 معناها إن الصور مجانية للاستخدام والتعديل من غير ذكر مصدر.

## خانة الكومنت

آخر صفحة قبل الطريق فيها خانة تكتب فيها. زرار «Send on WhatsApp» بيفتح واتساب على الرقم اللي في `contactPhone` والكلام جاهز في الشات. الموقع ثابت (GitHub Pages) فمفيش سيرفر ولا قاعدة بيانات — الرسالة مش بتتخزن على الموقع، بتوصل واتساب على طول.

## ملاحظة

الصفحة لازم تتفتح من لينك (GitHub Pages) عشان تقرا `content.json`.
