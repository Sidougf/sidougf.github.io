# موقع Aljami (GitHub Pages): https://sidougf.github.io/

هذا المجلد هو الموقع كاملاً. يفتحه رمز QR في الكتب الثمانية، ويقرأ منه التطبيق `config.json`،
وتتحقّق منه AdMob عبر `app-ads.txt`. **يجب أن يُنشر قبل طباعة الكتب**، لأن رمز QR يقود إليه.

## النشر (مرّة واحدة، 5 دقائق)
1. في GitHub: **New repository**. الاسم بالضبط `Sidougf.github.io`، و**Public**، ثم Create.
2. **Add file ← Upload files**:
   - اسحب **محتوى** هذا المجلد كلّه، وليس المجلد نفسه، دون `README.md` و`site.json`؛
   - ثم Commit.
3. **Settings ← Pages ← Source: Deploy from a branch ← main / root**، ثم Save.
4. بعد دقيقة أو اثنتين افتح https://sidougf.github.io/ ، ثم امسح رمز QR في أيّ كتاب للتأكّد.

> المستودع الرئيسي `khawarizm` يبقى **خاصّاً**. هذا المستودع العامّ لا يحوي إلا الموقع، ولا شيء من الكتب أو الكود.
> وإن أعطيتني صلاحية الكتابة عليه، أتولّى النشر والتحديث بنفسي.

## ما في المجلد
| الملف | الاستعمال |
|---|---|
| `index.html` | صفحة الهبوط |
| `privacy.html` | سياسة الخصوصية: رابطها في Play Console |
| `app-ads.txt` | ضع فيه معرّف الناشر من AdMob (انظر `app_flutter/ADMOB_SETUP.md`) |
| `config.json` | **إعدادات التطبيق عن بُعد**: الإعلانات، والرعاة، والمسابقة، والمتجر، والتواصل. عدّله مباشرة في GitHub (أيقونة القلم)، ويأخذه التطبيق في التشغيل التالي |
| `video/aljami-30s.mp4` | الفيديو الترويجي (العمودي) |
| `site.json` | إعدادات الصفحة (رابط Play، وواتساب، والبريد، ومعرّف AdMob)؛ لا يُرفع |

## التحديث
1. عدّل `site.json`، ثم نفّذ `python3 app_flutter/tools/build_pages.py`.
2. ارفع الملفات المتغيّرة.

**بعد نشر التطبيق على Play:** ضع رابطه في `playUrl`، فيتحوّل زرّ «قريباً» إلى «حمّله من Google Play».

## أمثلة على `config.json`
- **إيقاف كل الإعلانات فوراً:** `"enabled": false` داخل `"ads"`.
- **رقم واتساب للطلب:** `"contact": {"whatsapp": "213555000000", "email": "…", "orderUrl": ""}`.
- **مسابقة الشهر:**
  ```json
  "competition": {"month": "2026-11", "title": "مسابقة نوفمبر", "questions": 15, "prizes": "الأوّل: …"}
  ```
- **راعٍ:** انظر `app_flutter/MONETIZATION.md`.

**بعد كل تعديل:** تحقّق أن الملف ما زال JSON صحيحاً، مثلاً بـ https://jsonlint.com.
إن كان خاطئاً، يتجاهله التطبيق ويبقى على آخر نسخة صحيحة.
