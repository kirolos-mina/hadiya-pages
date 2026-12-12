# هدية — صفحات بتتقلب

موقع هدية رومانسي بالعربي على ٥ صفحات بتتقلب بالسحب: ظرف ← جواب على ورق بمهر ← فيلم صور ← أغنية ← طريق وسطر رومانسي.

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

## ملاحظة

الصفحة لازم تتفتح من لينك (GitHub Pages) عشان تقرا `content.json`.
