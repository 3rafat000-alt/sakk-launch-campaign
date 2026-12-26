# kripicard-feed — مصدر التغذية البصري من @kripicard

محتوى هذا المجلد مُولَّد آلياً بواسطة `tools/kripicard/scrape.mjs` (انظر `tools/kripicard/README.md`).

## المحتويات

| الملف | المحتوى |
|---|---|
| `media.json` | المانيفست الكامل: `source` + `count` + `items[]` — لكل صورة: `status_id` · `photo` · `status_url` · `media_id` · `media_url` · `local` · `format` · `size` · `bytes` · `width` · `height` · `sha256` · `downloaded_at` |
| `images/` | كل الصور المنزَّلة من `@kripicard` عبر X CDN بجودة `large` (2048px)، بأسماء `<status_id>_<photo>.<jpg\|png>` |
| `posts.json` | مقتطفات نصوص 125 منشوراً حديثاً من شريط `@kripicard` (لقطة 2026-12-25) — للتحليل فقط |
| `ANALYSIS.md` | تحليل المحتوى والأنماط وما يُؤخذ وما لا يُؤخذ لصكّ |
| `monitor.log` | سجل المراقبة (مستثنى من Git عبر `*.log`) |
| `../image-prompts/` | برمبت جاهز ومستقل لكل صورة من صور هذا المجلد (671 ملفاً) + `index.csv` — انظر `../image-prompts/README.md` |

## الأرقام الحالية (2026-12-25)

- الصور: **671** — كلها محمّلة ومُتحقَّق منها بـ SHA-256 (`node tools/kripicard/scrape.mjs --verify` → `verified: 671`, `problemCount: 0`).
- الحجم: نحو **211 ميغابايت** (211,000,000 بايت تقريباً).
- التوزيع: **280** أفقية · **258** مربعة · **133** عمودية.
- أكثر عرض شيوعاً: `2048px` (485 صورة)، ثم أحجام متغيّرة حتى `2048`.
- الوسط الحسابي للإنارة: `74.8` (وسيط `62.7`) — **253** صورة داكنة (`<50`)، **353** متوسطة (`50–150`)، **65** فاتحة (`≥150`).

## تجديد البيانات

```bash
# من جذر الريبو (docs/marketing/sakk-launch-campaign)
node tools/kripicard/scrape.mjs            # مزامنة كاملة (يستأنف: لا يعيد تحميل الموجود)
node tools/kripicard/scrape.mjs --verify   # تحقق من الملفات مقابل media.json
node tools/kripicard/monitor.mjs --once    # دورة واحدة: سحب + commit + push إن تغيّر شيء
node tools/kripicard/monitor.mjs           # مراقبة مستمرة كل 15 دقيقة
```

## حقوق
صور `@kripicard` محفوظة لأصحابها، وتُستخدم هنا داخل المؤسسة كمرجع تحليلي/إلهام بصري فقط. لا تُنشر كما هي ولا تُنسخ نصوصها أو تصميمها؛ تصاميم صكّ الناتجة يجب أن تكون أصلية من هوية صكّ ونصوصها الرسمية.
