# skills/ — المهارات الجاهزة للوكلاء

| المهارة | المجلد | الغرض |
|---|---|---|
| `sakk-image-redesign` | `skills/sakk-image-redesign/SKILL.md` | تعلّم الوكيل أن يجلب صورة عشوائية (أو محددة) وبرمبتها الكامل من موقع حملة صكّ على GitHub Pages عبر الـ API، ثم ينفّذ إعادة التصميم بهوية صكّ ويسلّم `output/redesign/<id>-sakk.png` + تقريره |

## كيف تُعطى المهارة لوكيل؟

- **OpenCode / Hermes:** انسخ مجلد `skills/sakk-image-redesign/` إلى مجلد مهارات الوكيل (مثلاً `.opencode/skills/`)، أو أعط الوكيل رابط الملف على الموقع:
  `https://3rafat000-alt.github.io/sakk-launch-campaign/skills/sakk-image-redesign/SKILL.md`
- **Claude / أي وكيل آخر:** أرفق ملف `SKILL.md` كما هو — يحتوي كل الأوامر والروابط التي يحتاجها.

## ما تحتاجه المهارة من الوكيل

- أوامر shell (`curl`، `python3`) ووصول إلى الإنترنت.
- القدرة على قراءة الصورة (رؤية) وإنتاج صورة PNG بمقاس 1080×1350.
- لا تحتاج إلى استنساخ الريبو ولا إلى أي مفتاح API — الموقع عام وثابت.
