# image-prompts — برمبت جاهز لكل صورة

نظام برمبت واحد **لكل صورة** من صور مصدر التغذية `kripicard-feed/` (671 صورة).
كل ملف `.md` مستقل وقصير: الصورة المرفقة تُعاد تصميمها كما هي (نفس الفكرة والتكوين) لكن باتجاه هوية وبراند صكّ — مع الألوان، التايبوغرافي، الشعار الرسمي، القواعد الأساسية، والمخرج.

> **الموقع التفاعلي (GitHub Pages):** https://3rafat000-alt.github.io/sakk-launch-campaign/
> **API:** https://3rafat000-alt.github.io/sakk-launch-campaign/site/api/index.json — وكل برمبت: `https://3rafat000-alt.github.io/sakk-launch-campaign/image-prompts/<id>.md`
> **مهارة الوكيل:** https://3rafat000-alt.github.io/sakk-launch-campaign/skills/sakk-image-redesign/SKILL.md

## كيف تستخدمه
1. اختر صورة من `index.csv` أو من الموقع التفاعلي.
2. سلّم الصورة نفسها للوكيل + محتوى الملف `image-prompts/<status_id>_<photo>.md`.
3. الوكيل ينتج:
   - `output/redesign/<status_id>_<photo>-sakk.png` — التصميم الجديد `1080×1350`
   - `output/redesign/<status_id>_<photo>-sakk.md` — تقريره (الفكرة · النصوص · نتيجة القبول)

## الملفات
| الملف | الوصف |
|---|---|
| `index.csv` | فهرس كل الصور: `index` · `status_id` · `photo` · `image` · `prompt_file` · `width` · `height` · `status_url` |
| `<status_id>_<photo>.md` | البرمبت المستقل لتلك الصورة (671 ملفاً) |
| `../tools/kripicard/build_image_prompts.py` | السكربت الذي يولّد المجلد كاملاً من `kripicard-feed/media.json` |

## إعادة التوليد
```bash
python3 tools/kripicard/build_image_prompts.py
```
