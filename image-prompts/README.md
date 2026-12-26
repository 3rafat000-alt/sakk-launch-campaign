# image-prompts — برمبت جاهز لكل صورة

نظام برمبت واحد **لكل صورة** من صور مصدر التغذية `kripicard-feed/` (671 صورة).
كل ملف `.md` مستقل تماماً: يحتوي تفاصيل الصورة + **القواعد الكاملة لهوية صكّ** + بوابة القبول العشرة + عقد التسليم — **بلا أي إحالة إلى ملف برمبت آخر**.

> **الموقع التفاعلي (GitHub Pages):** https://3rafat000-alt.github.io/sakk-launch-campaign/
> **API:** https://3rafat000-alt.github.io/sakk-launch-campaign/site/api/index.json — وكل برمبت: `https://3rafat000-alt.github.io/sakk-launch-campaign/image-prompts/<id>.md`
> **مهارة الوكيل:** https://3rafat000-alt.github.io/sakk-launch-campaign/skills/sakk-image-redesign/SKILL.md

## كيف تستخدمه
1. اختر صورة — مثلاً من `index.csv` — وسلّم الصورة نفسها إلى الوكيل (الصورة ليست بحاجة لأن تُقرأ من الريبو).
2. أعط الوكيل محتوى الملف: `image-prompts/<status_id>_<photo>.md` (أو الرابط المباشر على GitHub).
3. الوكيل ينتج:
   - `output/redesign/<status_id>_<photo>-sakk.png` — التصميم الجديد `1080×1350`
   - `output/redesign/<status_id>_<photo>-sakk.md` — تقريره (الفكرة · النصوص · نتيجة بنود القبول)

## الملفات
| الملف | الوصف |
|---|---|
| `index.csv` | فهرس كل الصور: `index` · `status_id` · `photo` · `image` · `prompt_file` · `width` · `height` · `status_url` · `caption_available` |
| `<status_id>_<photo>.md` | البرمبت الكامل والمستقل لتلك الصورة (671 ملفاً) |
| `../tools/kripicard/build_image_prompts.py` | السكربت الذي يولّد المجلد كاملاً من `kripicard-feed/media.json` |

## إعادة التوليد
```bash
cd docs/marketing/sakk-launch-campaign   # أو من جذر الريبو المستنسخ
python3 tools/kripicard/build_image_prompts.py
```

## ملاحظات
- النص الأصلي (caption) إن وُجد مشمول كمقتطف قصير للسياق فقط ومعه منع صريح من نسخه أو نسخ أسلوبه.
- كل القيم (ألوان · خط · شعار · نصوص) من المصادر الرسمية لصكّ، والقواعد مطابقة لـ `brand.md` و`prompt.md` و`AGENTS.md`.
- لا يوجد في أي ملف برمبت نطاق أو رابط لتطبيق صكّ (قرار المالك 2026-12-25: `sakk.app` مؤجّل حتى تحديث الموقع المنشور).
