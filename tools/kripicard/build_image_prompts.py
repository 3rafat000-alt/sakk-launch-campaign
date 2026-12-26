#!/usr/bin/env python3
"""
SAKK · per-image redesign prompt builder (simple version)
---------------------------------------------------------
Builds one short, self-contained prompt for EVERY image in
kripicard-feed/media.json: the attached image must be redesigned the same way
but for the SAKK brand (colors, typography, official logo, basic rules,
output). No image analysis and no long how-to.

Usage (from the repo root):
    python3 tools/kripicard/build_image_prompts.py
    python3 tools/kripicard/build_image_prompts.py --out image-prompts
"""
import argparse
import csv
import json
import pathlib

REPO = pathlib.Path(__file__).resolve().parents[2]
DEFAULT_OUT = REPO / "image-prompts"
FEED = REPO / "kripicard-feed"
BASE_URL = "https://3rafat000-alt.github.io/sakk-launch-campaign"


def build_prompt(item, idx, total):
    status_id = str(item["status_id"])
    photo = item["photo"]
    base = f"{status_id}_{photo}"
    local = item["local"]
    return f"""# إعادة تصميم الصورة `{base}` لهوية صكّ

> `{idx}` من `{total}` — نظام برمبت واحد لكل صورة في `kripicard-feed/`.

## المهمة

الصورة المرفقة (`kripicard-feed/{local}` — يسلّمها المالك مع البرمبت) هي المرجع.
**أعد تصميم هذه الصورة نفسها — نفس الفكرة ونفس بنية التكوين — لكن لعلامة «صكّ» (SAKK) وباتجاه هوية وبراند صكّ فقط، لا أكثر.**

- رابط المنشور الأصلي: {item['status_url']}
- المخرج: PNG بمقاس `1080×1350` — sRGB.
- احفظ الملف باسم: `output/redesign/{base}-sakk.png`.

## الألوان

- خلفية داكنة: `#090A09`
- اللون الرئيسي لصكّ (ليموني): `#C8FF00` — لا يتجاوز 20% من مساحة اللوحة
- النص الأساسي: `#F4F4F0` — النص الثانوي: `#9DA29D`
- الفواصل الشعرية: `#303330`
- خلفية فاتحة (إن لزم): `#F6F6F2` — والنص فوقها `#090A09`، والثانوي `#4C514C`، والفواصل `#D8DAD4`

لا تستخدم `#B6FF00`.
لا ليموني كنص أو أيقونة على خلفية فاتحة؛ النص داخل أي مساحة ليمونية يكون حبر `#090A09`؛ لا ليموني على ليموني.

## التايبوغرافي

- العربية: **`IBM Plex Sans Arabic`** بأوزان `400` / `500` / `600` / `700`.
- اللاتينية والأرقام: **`IBM Plex Sans`**.
- لا خط آخر، ولا `italic`، ولا تباعد أحرف على العربية.
- ملفات الخطوط: `assets/fonts/` — وعلى الموقع: `{BASE_URL}/assets/fonts/`.

## الشعار

- استخدم ملفات الشعار الرسمية فقط: `assets/logo/lockup/sakk-horizontal-on-dark.svg` (على الداكن) · `assets/logo/lockup/sakk-horizontal-on-light.svg` (على الفاتح) · `assets/logo/mark/sakk-mark-on-dark.svg` · `assets/logo/mark/sakk-mark-on-light.svg` · `assets/logo/mark/sakk-mark-on-lime-tile.svg` — وعلى الموقع بنفس المسار تحت `{BASE_URL}/assets/logo/`.
- لا ترسم الشعار ولا تعدّل شكله ولا لونه ولا تقلبه: الرمز يميناً والاسم عن يساره، وارتفاع الرمز داخل القفل ≥ `120px`، والمساحة الآمنة حوله `2u` ≈ 16% من ارتفاع الرمز.

## القواعد

- العربية فقط واتجاه RTL — الاسم `صكّ` (بشدّة على الكاف).
- مسطّح تماماً: بلا حاويات بطاقات، بلا خلفيات شبكة، بلا ظلال، بلا تدرجات، بلا توهج، بلا حدود ملوّنة، بلا إيموجي، بلا صور أشخاص.
- لا أرقام رسوم ولا نسب مئوية ولا مبالغ ولا حدود، ولا بيانات تواصل، ولا QR/باركود، ولا نطاق أو رابط، ولا ادعاءات («الأفضل/الأول/الأسرع/الأكثر أماناً» …).
- أي نص عربي يجب أن يكون صحيحاً 100% — إن تعذّر ذلك فلا تسلّم نصاً مكسوراً.
"""


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    args = ap.parse_args()
    out_dir = pathlib.Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    manifest = json.loads((FEED / "media.json").read_text(encoding="utf-8"))
    items = manifest.get("items", [])
    total = len(items)
    rows = []
    for idx, item in enumerate(items, 1):
        base = f"{item['status_id']}_{item['photo']}"
        prompt = build_prompt(item, idx, total)
        (out_dir / f"{base}.md").write_text(prompt, encoding="utf-8")
        rows.append({
            "index": idx,
            "status_id": item["status_id"],
            "photo": item["photo"],
            "image": item["local"],
            "prompt_file": f"{base}.md",
            "width": item.get("width"),
            "height": item.get("height"),
            "status_url": item["status_url"],
        })

    with open(out_dir / "index.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)

    readme = f"""# image-prompts — برمبت جاهز لكل صورة

نظام برمبت واحد **لكل صورة** من صور مصدر التغذية `kripicard-feed/` ({total} صورة).
كل ملف `.md` مستقل وقصير: الصورة المرفقة تُعاد تصميمها كما هي (نفس الفكرة والتكوين) لكن باتجاه هوية وبراند صكّ — مع الألوان، التايبوغرافي، الشعار الرسمي، القواعد الأساسية، والمخرج.

> **الموقع التفاعلي (GitHub Pages):** https://3rafat000-alt.github.io/sakk-launch-campaign/
> **API:** https://3rafat000-alt.github.io/sakk-launch-campaign/site/api/index.json — وكل برمبت: `{BASE_URL}/image-prompts/<id>.md`
> **مهارة الوكيل:** {BASE_URL}/skills/sakk-image-redesign/SKILL.md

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
| `<status_id>_<photo>.md` | البرمبت المستقل لتلك الصورة ({total} ملفاً) |
| `../tools/kripicard/build_image_prompts.py` | السكربت الذي يولّد المجلد كاملاً من `kripicard-feed/media.json` |

## إعادة التوليد
```bash
python3 tools/kripicard/build_image_prompts.py
```
"""
    (out_dir / "README.md").write_text(readme, encoding="utf-8")
    print(f"wrote {total} prompt files + index.csv + README.md to {out_dir}")


if __name__ == "__main__":
    main()
