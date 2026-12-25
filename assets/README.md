# assets/ — أصول الهوية (قراءة فقط)

> هذه نسخ حرفية من مصدر الحقيقة في المستودع الأصلي:
> - الشعار والتوكنات: `SAKK/brand/` (المصدر الوحيد للألوان والخطوط والشعار — **قراءة فقط**)
> - الخطوط: `SAKK/frontend/ui/src/assets/fonts/`
>
> **لا تعدّل أي ملف هنا، ولا تغيّر أسماء الملفات، ولا تُعِد تصدير الشعار.**

## الهيكل

| المسار | المحتوى |
|---|---|
| `logo/mark/` | الرمز وحده — 13 ملف SVG: `sakk-mark.svg` · `sakk-mark-on-dark.svg` · `sakk-mark-on-light.svg` · `sakk-mark-on-lime-tile.svg` · `sakk-mark-on-dark-tile.svg` · `sakk-mark-tile-light.svg` · `sakk-mark-black.svg` · `sakk-mark-white.svg` · `sakk-mark-currentColor.svg` + نسخ `-clearspace` للـ on-dark/on-light/black/white |
| `logo/wordmark/` | الاسم العربي `صكّ`: `sakk-wordmark-ar-on-dark.svg` · `-on-light.svg` · `-black.svg` |
| `logo/lockup/` | القفل الأفقي والعمودي: `sakk-horizontal-{on-dark,on-light,black,white}.svg` · `sakk-vertical-{on-dark,on-light,black,white}.svg` |
| `logo/lockup-latin/` | القفل الوحيد الذي يظهر فيه `SAKK`: `sakk-{horizontal,vertical}-latin-{on-dark,on-light,black,white}.svg` |
| `logo/sakk-master.svg` | اللوحة الأم للشعار (1920×1080 بإحداثيات الأصل) |
| `logo/png/` | نسخ PNG شفافة: `sakk-horizontal-on-dark-1600w.png` · `sakk-horizontal-on-light-1600w.png` · `sakk-vertical-on-dark-900w.png` · `sakk-vertical-on-light-900w.png` · `sakk-mark-lime-1024.png` · `sakk-mark-ink-1024.png` · `sakk-mark-white-1024.png` · `sakk-mark-black-1024.png` · `icon-192.png` · `icon-512.png` · `favicon.svg` |
| `card/` | البطاقة الرسمية: `sakk-card-front.svg` · `sakk-card-back.svg` · `sakk-card-front-lime.svg` · `sakk-card-back-lime.svg` · `sakk-card-front-300dpi.png` · `sakk-card-back-300dpi.png` |
| `fonts/` | `IBMPlexSansArabic-400/500/600/700.woff2` · `IBMPlexSans-latin.woff2` + `OFL-IBM-Plex-Sans-Arabic.txt` · `OFL-IBM-Plex-Sans.txt` |
| `tokens/` | `sakk-brand.tokens.json` · `sakk-brand.tokens.css` · `contrast.txt` · `sakk-scale.tokens.json` |
| `icons/README.md` | دليل الأيقونات (`lucide-react ^1.94.0`) |

## قواعد سريعة
- **الخلفية الداكنة** (`#090A09`): استخدم `*-on-dark` — الرمز `#C8FF00` والاسم `#F4F4F0`.
- **الخلفية الفاتحة** (`#F6F6F2` / `#FFFFFF`): استخدم `*-on-light` — كل الشعار حبر `#090A09`، أو `sakk-mark-on-lime-tile.svg`.
- **RTL:** الرمز يميناً والاسم يساره — لا تقلب الرمز.
- **ممنوع:** التمديد، الضغط، التدوير، تغيير اللون، الظل/التوهج/التدرج، القلب الأفقي، الحدّ حول الرمز، الشفافية، الخلفية المزدحمة، تعديل رأس أو شق.
- **المساحة الآمنة:** `2u` ≈ 16 % من ارتفاع الرمز (`u = 49` وحدة من أصل `536×615`).

## غير موجود هنا عمداً
- `SAKK/brand/pattern/*` — أنماط الخلفية المتكررة: **ممنوع استعمالها كخلفية** إلا بموافقة المالك.
- `SAKK/brand/mockups-display-only/*` — انعكاس ولمعان: ليست الشعار الرسمي المسطح، **لا تُستخدم**.
- أي صور فوتوغرافية لأشخاص أو أصول بشرية خارجية.
