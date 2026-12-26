---
name: sakk-image-redesign
description: Redesign one scraped @kripicard feed image into an original SAKK-branded marketing visual by fetching the image and its self-contained prompt from the public SAKK launch website API (not from a repo clone). Use when asked to "أعد تصميم الصورة لصك", "برمبت صورة صك", or to pick a random image from the SAKK feed and redesign it.
---

# SAKK Image Redesign

يحوّل هذه المهارة الوكيل إلى منفّذ مباشر: يجلب صورة وبرمبتها من **موقع حملة صكّ** (GitHub Pages) ثم ينتج تصميماً أصلياً لصكّ متبعاً قواعد هوية صكّ.

## 1. عنوان الموقع (BASE)

```text
BASE="https://3rafat000-alt.github.io/sakk-launch-campaign"
```

- الموقع التفاعلي: `$BASE/`
- **API الفهرس:** `$BASE/site/api/index.json`
- تفاصيل صورة: `$BASE/site/api/item/<id>.json`
- **البرمبت (Markdown):** `$BASE/image-prompts/<id>.md`
- الصورة: من الحقل `image_url` في الفهرس
- دليل الوكلاء: `$BASE/site/api/llms.txt`
- أصول الشعار: `$BASE/assets/logo/…` · الخطوط: `$BASE/assets/fonts/…` · التوكنات: `$BASE/assets/tokens/sakk-brand.tokens.json`

`id` = `<status_id>_<photo>` — مثال: `2136457455278174622_1`.
عدد الصور في الفهرس: **671**.

> **مهم:** البرمبت يُجلب من الموقع (الرابط أعلاه) ولا يُقرأ من نسخة المستودع. الصورة أيضاً تُنزَّل من `image_url` على الموقع.

## 2. الخطوات الإلزامية

### الخطوة 1 — اجلب الفهرس
```bash
curl -sS "$BASE/site/api/index.json" -o /tmp/sakk-index.json
python3 - <<'PY'
import json
d = json.load(open("/tmp/sakk-index.json"))
print("count:", d["count"], "| stats:", d["stats"])
print("keys:", list(d["items"][0].keys()))
PY
```

### الخطوة 2 — اختر صورة
إن حدّد المستخدم صورة/معرّفاً فاستخدمه مباشرة؛ وإلا اختر عشوائياً:
```bash
python3 - <<'PY'
import json, random
d = json.load(open("/tmp/sakk-index.json"))
it = random.choice(d["items"])
print(json.dumps({k: it[k] for k in ("id","width","height","image_url","prompt_url","item_url","status_url")}, ensure_ascii=False, indent=1))
open("/tmp/sakk-choice.json","w").write(json.dumps(it, ensure_ascii=False))
PY
```

### الخطوة 3 — اجلب تفاصيل الصورة والبرمبت والملف
```bash
python3 - <<'PY'
import json, pathlib
it = json.load(open("/tmp/sakk-choice.json"))
pathlib.Path("/tmp/sakk-id.txt").write_text(it["id"])
pathlib.Path("/tmp/sakk-image-url.txt").write_text(it["image_url"])
pathlib.Path("/tmp/sakk-prompt-url.txt").write_text(it["prompt_url"])
pathlib.Path("/tmp/sakk-image-name.txt").write_text(it["image_file"])
print(it["id"], it["width"], it["height"], it["orientation"])
PY

ID=$(cat /tmp/sakk-id.txt)
IMG_URL=$(cat /tmp/sakk-image-url.txt)
PROMPT_URL=$(cat /tmp/sakk-prompt-url.txt)
IMG_NAME=$(cat /tmp/sakk-image-name.txt)

mkdir -p /tmp/sakk-work
curl -sSfL -o "/tmp/sakk-work/${IMG_NAME}" "$IMG_URL"
curl -sSf "$PROMPT_URL" -o "/tmp/sakk-work/${ID}.md"
curl -sSf "https://3rafat000-alt.github.io/sakk-launch-campaign/site/api/item/${ID}.json" -o "/tmp/sakk-work/${ID}.json"

# تحقق سريع
python3 - <<'PY'
import json, pathlib
it = json.load(open("/tmp/sakk-choice.json"))
img = pathlib.Path("/tmp/sakk-work") / it["image_file"]
prompt = pathlib.Path("/tmp/sakk-work") / (it["id"] + ".md")
print("image bytes:", img.stat().st_size, "| prompt chars:", len(prompt.read_text()))
print("prompt has rules:", "أعد تصميم هذه الصورة نفسها" in prompt.read_text())
PY
```

### الخطوة 4 — نفّذ البرمبت
1. اقرأ الصورة المختارة (`/tmp/sakk-work/<IMG_NAME>`) — هي **مرجع الفكرة والتكوين فقط**.
2. اقرأ البرمبت (`/tmp/sakk-work/<ID>.md`) — يحتوي:
   - الصورة المرفقة والمطلوب: **أعد تصميم هذه الصورة نفسها — نفس الفكرة ونفس بنية التكوين — لكن لعلامة صكّ وباتجاه هوية وبراند صكّ فقط**.
   - الألوان (HEX) والتايبوغرافي والشعار الرسمي والقواعد الأساسية والمخرج.
3. أنتج تصميماً **أصلياً جديداً بالكامل** لصكّ وفق البرمبت — لا تقتبس نصوص `@kripicard` ولا شعارها ولا صورها ولا أسلوبها.
4. إن كنت تحتاج أصول الشعار فاجلبها من الموقع (لا تَرسم الشعار يدوياً):
   - `$BASE/assets/logo/lockup/sakk-horizontal-on-dark.svg`
   - `$BASE/assets/logo/lockup/sakk-horizontal-on-light.svg`
   - `$BASE/assets/logo/mark/sakk-mark-on-dark.svg`
   - `$BASE/assets/logo/mark/sakk-mark-on-light.svg`
   - `$BASE/assets/logo/mark/sakk-mark-on-lime-tile.svg`
   - بدائل PNG: `$BASE/assets/logo/png/sakk-horizontal-on-dark-1600w.png` · `sakk-horizontal-on-light-1600w.png` · `sakk-mark-lime-1024.png` · `sakk-mark-ink-1024.png`
5. احفظ النتائج:
   - `output/redesign/<id>-sakk.png` — التصميم النهائي `1080×1350` PNG sRGB.
   - `output/redesign/<id>-sakk.md` — التقرير: الصورة المختارة، الفكرة المستخرجة، النصوص الحرفية، ونتيجة التحقق من قواعد البرمبت (الشعار الرسمي · النص العربي 100% · الألوان · لا أرقام/ادعاءات · المقاس 1080×1350).

## 3. الحقول المتوقعة في `site/api/index.json`

| الحقل | المعنى |
|---|---|
| `id` | `<status_id>_<photo>` |
| `index` | ترتيب الصورة في الفهرس (1…671) |
| `status_id` / `photo` | رقم منشور X ورقم الصورة |
| `width` / `height` / `orientation` | الأبعاد والاتجاه (`landscape` · `square` · `portrait`) |
| `status_url` | رابط المنشور الأصلي |
| `image_file` | اسم الملف |
| `image_url` | رابط تنزيل الصورة من الموقع |
| `prompt_url` | رابط البرمبت (Markdown) |
| `item_url` | رابط JSON تفاصيل هذه الصورة |
| `has_caption` / `caption` | هل يوجد نص منشور أصلي (مقتطف قصير للسياق فقط) |

## 4. معالجة الأخطاء (فشل بصوت عالٍ)

| الحالة | الإجراء |
|---|---|
| `curl` يعيد 404 أو غير 200 | تحقّق من `ID` ومن أن الموقع متاح: `curl -sI $BASE/site/api/index.json` — لا تخترع بيانات ولا ملفاً |
| `index.json` فارغ أو `items` غير موجودة | توقّف وأبلغ؛ لا تستخدم نسخة قديمة من الريبو |
| الشعار غير متاح | توقّف واطلب الأصول — **لا ترسم الشعار** ولا تستبدله |
| تعذّر رسم النص العربي بشكل صحيح | لا تُسلّم نصاً مكسوراً؛ سلّم خلفية نظيفة + جدول النصوص كما يطلبه البند 10 |
| أي قاعدة من قواعد البرمبت فاشلة (الشعار / النص العربي / الألوان / المقاس) | لا تُعلن الاكتمال — أعد العمل أو أبلغ بصراحة |

## 5. ملخص الثوابت (النسخة الكاملة داخل البرمبت المجلوب)

- العربية فقط RTL · الاسم `صكّ` بالشدّة.
- الألوان: خلفية `#090A09` (أو فاتح `#F6F6F2`) · رئيسي `#C8FF00` ≤ 20 % · نص `#F4F4F0` / `#090A09` — **ممنوع `#B6FF00`**.
- الشعار الرسمي فقط — لا يعاد رسمه ولا يُقلب — الرمز يميناً والاسم يساره — مساحة آمنة `2u` ≈ 16 % — ارتفاع الرمز داخل القفل ≥ 120px.
- الخط `IBM Plex Sans Arabic` (400/500/600/700) و`IBM Plex Sans` للاتينية والأرقام — لا تباعد أحرف على العربية.
- مسطّح تماماً: بلا بطاقات، بلا شبكة، بلا ظلال/تدرجات/توهج/حدود ملوّنة/glassmorphism، بلا إيموجي، بلا صور أشخاص.
- لا أرقام رسوم/نسب/مبالغ/حدود، لا بيانات تواصل، لا QR، لا ادعاءات («الأفضل/الأول/الأسرع/الأكثر أماناً»…)، ولا نطاق مكتوب في التصميم.
- المخرج `1080×1350` PNG sRGB — `output/redesign/<id>-sakk.png` + تقرير `.md`.
- تحقّق قبل التسليم: الشعار الرسمي من الملف غير معدّل، النص العربي صحيح 100% وباتجاه RTL، الألوان المحددة فقط، لا أرقام/ادعاءات/QR/نطاق، المقاس `1080×1350`.

## 6. تحقق سريع من أن الموقع حيّ

```bash
curl -sS -o /dev/null -w "%{http_code}\n" "https://3rafat000-alt.github.io/sakk-launch-campaign/"
curl -sS "https://3rafat000-alt.github.io/sakk-launch-campaign/site/api/index.json" | python3 -c "import json,sys; d=json.load(sys.stdin); print(d['count'], d['stats'])"
curl -sS "https://3rafat000-alt.github.io/sakk-launch-campaign/image-prompts/2136457455278174622_1.md" | head -3
```
