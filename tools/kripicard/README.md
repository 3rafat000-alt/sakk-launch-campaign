# tools/kripicard — سكربتات سحب صور @kripicard

سكربتان مستقلان (Node.js 18+، بلا أي حزم npm) لبناء وتحديث «مصدر التغذية» البصري من حساب X: `@kripicard`:

| السكربت | الوظيفة |
|---|---|
| `scrape.mjs` | يفتح `https://x.com/kripicard/media` في متصفح Chrome الحقيقي عبر أداة `browse` (إضافة OpenCode Browse)، يمرّر حتى نهاية الشبكة، يحمّل **كل الصور** من CDN X بجودة `large` (2048px)، ويكتب `kripicard-feed/media.json` ببصمة SHA-256 وأبعاد وحجم كل صورة. يستأنف من حيث توقف (لا يعيد تحميل الموجود). |
| `monitor.mjs` | مراقبة مؤتمتة: يشغّل `scrape.mjs` كل مدة (افتراضياً 900 ثانية = 15 دقيقة)، وعند وجود صور جديدة يضيفها إلى Git ثم يعمل `commit` و`push` تلقائياً إلى GitHub. |
| `build_image_prompts.py` | يولّد `image-prompts/` — ملف برمبت مستقل لكل صورة (671 ملفاً) يحتوي تفاصيل الصورة + القواعد الكاملة لهوية صكّ + بوابة القبول + التسليم، مع `index.csv` و`README.md`. التشغيل: `python3 tools/kripicard/build_image_prompts.py` من جذر الريبو. |

## المتطلبات

1. **Chrome مفتوح** وفيه إضافة **OpenCode Browse** متصلة بحساب X (@sakkwallet) — الجلسة الحالية هي التي تُستخدم؛ لا يُخزَّن أي بريد/كلمة مرور/مفتاح في السكربت.
2. **بريد/كلمة مرور X:** لا يحتاجهما السكربت إطلاقاً.
3. `git` مع صلاحية دفع إلى الريموت (`origin`) — في هذا الريبو أعدّ `credential.helper store` ليقرأ من `/root/.git-credentials` (خارج الريبو).
4. Node.js 18+ (محلياً: `v22.22.1`).

## الاستعمال

من جذر الريبو (`docs/marketing/sakk-launch-campaign/`):

```bash
# 1) سحب كامل (أول مرة أو مزامنة كاملة)
node tools/kripicard/scrape.mjs

# 2) التحقق من أن الملفات على القرص مطابقة للمانيفست (عدد، SHA-256، الأبعاد)
node tools/kripicard/scrape.mjs --verify

# 3) دورة مراقبة واحدة (مناسبة للـ cron)
node tools/kripicard/monitor.mjs --once

# 4) مراقبة مستمرة كل 15 دقيقة + رفع تلقائي إلى GitHub
node tools/kripicard/monitor.mjs

# خيارات مفيدة
node tools/kripicard/scrape.mjs --help
node tools/kripicard/monitor.mjs --help
```

### الخيارات الأكثر استعمالاً

| الخيار | القيمة الافتراضية | المعنى |
|---|---|---|
| `--out <dir>` | `<repo>/kripicard-feed` | مجلد التغذية |
| `--size <size>` | `large` | حجم X CDN: `orig` \| `large` \| `medium` \| `small` |
| `--handle <name>` | `kripicard` | الحساب المصدر |
| `--concurrency <n>` | `6` | عدد التحميلات المتوازية |
| `--max-scrolls <n>` | `60` | سقف التمرير |
| `--verify` | — | فحص الملفات مقابل المانيفست بدون سحب |
| `--dry-run` | — | سحب القائمة فقط دون تحميل أو كتابة |
| `--interval <seconds>` | `900` | (مراقب) المدة بين الدورات |
| `--once` | — | (مراقب) دورة واحدة ثم خروج |
| `--no-push` | — | (مراقب) commit محلي بلا push |

## المخرجات

```
kripicard-feed/
├── media.json          # المانيفست: source + count + items[{status_id, photo, status_url, media_id, media_url, local, format, size, bytes, width, height, sha256, downloaded_at}]
└── images/
    └── <status_id>_<photo>.<jpg|png>
```

- الأسماء ثابتة: `status_id` هو رقم منشور X و`photo` هو ترتيب الصورة في المنشور (`1` للأولى).
- لا تُحذف صورة قديمة ولا يُعاد كتابتها: التحميل ذرّي (`.tmp` ثم `rename`) والموجود يُفحص فقط.
- الملفات المؤقتة والقفل والسجل (`monitor.log`) مستثناة من Git عبر `.gitignore`.

## جدولة المراقبة (اختياري)

المراقب في وضع الحلقة يعمل حتى الإيقاف (`Ctrl+C` — يوقف نفسه بلطف وينتظر انتهاء الدورة الجارية).

للجدولة عبر cron كل 15 دقيقة:

```cron
*/15 * * * * cd "/root/Desktop/SOFI AI/docs/marketing/sakk-launch-campaign" && /usr/bin/node tools/kripicard/monitor.mjs --once >> /tmp/kripicard-monitor.log 2>&1
```

## الأمن

- لا يوجد أي سر داخل الريبو: لا كلمات مرور، لا مفاتيح API، لا جمل استرداد.
- جلسة X تأتي من المتصفح المفتوح عبر إضافة OpenCode Browse.
- ملف الاعتماد الخاص بـ GitHub هو `/root/.git-credentials` (خارج الريبو) ويُقرأ عبر `credential.helper store`.

## ملاحظة حقوق

صور `@kripicard` محفوظة لأصحابها وتُستخدم هنا داخل المؤسسة كمرجع تحليلي/إلهام بصري فقط — لا تُنشر ولا تُعيد نشرها كما هي، ولا تُنسخ نصوصها أو تصميمها؛ التصاميم الناتجة لصكّ يجب أن تكون أصلية من هوية صكّ ونصوصها الرسمية.

## استكشاف الأخطاء

| العطل | السبب المحتمل | الحل |
|---|---|---|
| `media grid did not appear within 60s` | جلسة X انتهت أو الإضافة غير متصلة | افتح Chrome وتأكد من تسجيل الدخول إلى x.com، ثم أعد المحاولة |
| `browse is not available` | أداة `browse` غير موجودة أو الريلاي لا يعمل | افتح Chrome من جديد وشغّل `browse status` للتحقق |
| `git push failed` | انتهت صلاحية بيانات GitHub | حدّث `/root/.git-credentials` أو ربط GitHub |
| تحميل صورة واحدة يفشل | انقطاع مؤقت في CDN | أعد تشغيل السكربت — الموجود يُستأنف والصور الفاشلة تُعاد |
