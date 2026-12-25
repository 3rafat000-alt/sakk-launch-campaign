# هوية صكّ (SAKK brand kit) — دليل الاستخدام

الحالة: مقترح للمراجعة (CASE-20261129-042). لا يُستبدل أي ملف في التطبيق أو المواقع إلا بتغيير لاحق منفصل.
العربية فقط واتجاه RTL. الرمز المعتمد واحد ولا يُقلب في RTL.

للمالك: افتح `brand/preview.html` بنقرة مزدوجة. ملف واحد يعمل بلا إنترنت.

## البنية

| المسار | المحتوى |
|---|---|
| `src/` | سكربتات التوليد والتحقق. `geometry.py` مصدر الهندسة الوحيد |
| `logo/` | `sakk-master.svg` (لوحة 1920x1080 بإحداثيات الأصل)، الرمز وحده، القفلان |
| `logo/lockup-latin/` | النسخة الوحيدة التي يظهر فيها SAKK |
| `tokens/` | `sakk-brand.tokens.json` و`.css` و`contrast.txt` (ناتج الفحص كما هو) |
| `export/` | أصول المنصات بالمسارات النسبية نفسها داخل المشروع، ومعها البطاقة وصورة المشاركة وأحجام صغيرة |
| `export/store/`، `social/`، `email/`، `print/` | تطبيقات الهوية الجديدة (انظر "التطبيقات الجديدة") |
| `pattern/` | نمط قابل للتكرار (داكن، فاتح، على اللون الرئيسي) |
| `mockups-display-only/` | انعكاس ولمعان. **للعرض فقط، ليست الشعار الرسمي المسطح** |
| `preview.html` | المعاينة المكتفية بذاتها |

لا تعدّل ملفاً مولّداً بيدك: عدّل `src/` ثم أعد التوليد (التوليد يمسح `logo/ tokens/ export/ pattern/ mockups-display-only/` ويكتبها من جديد).

## التوليد والتحقق

المتطلبات: Python 3، وGoogle Chrome (`/usr/bin/google-chrome` أو المتغير `CHROME`)، والحزمتان المثبتتان الإصدار في `src/requirements.txt` داخل بيئة مؤقتة خارج المستودع.

```sh
# مرة واحدة (يحتاج python3-venv مع pip)
python3 -m venv /tmp/sakk-brand-venv && /tmp/sakk-brand-venv/bin/pip install -r brand/src/requirements.txt

# أمر التوليد الواحد
/tmp/sakk-brand-venv/bin/python brand/src/build.py
# بلون رئيسي آخر (يشتق hover وactive ويعيد توليد كل شيء)
/tmp/sakk-brand-venv/bin/python brand/src/build.py --primary '#B6FF00'

python3 brand/src/verify.py     # يخرج برمز 1 عند أي فشل
python3 brand/src/contrast.py   # جدول التباين للونين
```

على جهاز لا يتوفر فيه `ensurepip` يُشغَّل pip من ملف wheel الخاص به دون تثبيته. Chrome يُشغَّل بـ`--no-sandbox` فقط عند التشغيل بحساب root، ولا يحمّل إلا محتوى محلياً مولّداً.

## الهندسة

الإحداثيات منقولة حرفياً من صورة المالك (1920x1080، لم تكن محفوظة كملف وقت العمل). مضلع خارجي وفراغ داخلي واحد، `fill-rule="evenodd"`. التحجيم والإزاحة فقط عبر `transform` و`viewBox`؛ قيمة `d` واحدة في كل الملفات و`verify.py` يقارنها بنسخة مكتوبة بشكل مستقل.

- أبعاد الرمز: 536 × 615 وحدة.
- الوحدة `u` = سمك ضلع الرمز = 49 وحدة (نحو 8% من ارتفاعه).
- الشق بين المثلثين: 42 وحدة رأسياً (6.8% من الارتفاع).

## المساحة الآمنة وأصغر حجم

- المساحة الآمنة `2u` من كل جهة (نحو 16% من ارتفاع الرمز). ملفات القفل تتضمنها؛ وللرمز وحده ملفات `*-clearspace.svg`. ملفات `sakk-mark*.svg` الأخرى مقصوصة على حدود الرمز.
- أصغر ارتفاع للرمز: **24px** على الشاشة، **8mm** في الطباعة (الشق نحو 0.55mm).
- القفلان: أصغر ارتفاع للرمز داخلهما **24px / 8mm**، أي ارتفاع ملف الأفقي (بهامشه) نحو 32px / 10.5mm. لم تُجرَ تجربة طباعة.
- القفل الذي فيه SAKK: أصغر ارتفاع للرمز **48px / 16mm**؛ عند 24px تصير كلمة SAKK غير مقروءة.
- 16px لأيقونة تبويب المتصفح فقط. له إخراج خاص (`favicon16` في `build.py`) بالهندسة الرسمية نفسها: ارتفاع الرمز 15px، إزاحة 1px من اليسار و0 من الأعلى، فيقع الضلعان العموديان والذراعان على نقاط كاملة. مستعمل في `export/small/favicon-16.png` وفي مدخل 16 داخل ملفي ICO. أيقونات SVG للمواقع و`app_icon_16.png` (ماك) لم تتغير. تبقى الأضلاع نحو 1.2px والحواف المائلة متدرجة.
- أصغر رمز معتمد 24px هو `export/small/mark-24.png` (ارتفاع الرمز 24px كاملاً). `favicon-24.png` فيه هامش (ارتفاع الرمز نحو 21px) وليس مثال أصغر حجم.
- **غير معتمد:** نسخة بأضلاع أسمك تغيّر الهندسة. تظهر في المعاينة فقط تحت عنوان "غير معتمد"، ولا تُصدَّر ولا تُستعمل في أي أيقونة.

## استعمال الشعار

| الخلفية | المستعمل |
|---|---|
| داكنة | `*-on-dark` (الرمز بالرئيسي، الاسم `#F4F4F0`) |
| فاتحة | `*-on-light` (كله حبر `#090A09`)، أو رمز داكن على مربع بالرئيسي |
| طباعة بلون واحد | `*-black` أو `*-white` |

RTL: في القفل الأفقي الرمز على اليمين (بداية القراءة) والاسم عن يساره.

ممنوع: التمديد أو الضغط، التدوير، تغيير اللون، الظل أو التوهج، القلب الأفقي، أي حدّ حول الرمز (والحدود الملونة ممنوعة في كل الواجهات)، الخلفية المزدحمة، الشفافية أو البهتان، تعديل أي رأس أو عرض الشق، واللون الليموني على الأبيض كشعار أو نص.

## الألوان

- هذا المجلد هو **المصدر الوحيد** لقيم الألوان (`src/colors.py` ثم `tokens/`). التطبيق يستهلكها حسب جدول المطابقة أدناه.
- `doc` = من وثيقة المالك. `proposed` = مقترح يحتاج موافقة (الوضع الفاتح كاملاً، ألوان الحالات، `border-strong`، `focus`، `on-primary`، `text-secondary`، `text-muted-readable`، `text-disabled`). `derived` = محسوب من الرئيسي.
- الرئيسي مدخل واحد. للون الوثيقة تُستعمل hover `#D9FF54` وactive `#28310D` حرفياً؛ لغيره: hover = الرئيسي ممزوجاً بالأبيض 32%، active = الحبر ممزوجاً بالرئيسي 16%.
- **التوصية:** `#C8FF00` للشعار والواجهة معاً: قيمة مكتوبة محددة، بينما `#B6FF00` قراءة تقريبية من صورة. التباين على الداكن ممتاز للاثنين (16.77 و16.33). القرار للمالك.
- الحدود و`focus` محايدة. `border` (`#303330`) زخرفي فقط (1.25–1.55)؛ عندما يكون الحدّ هو ما يعرّف عنصراً تفاعلياً استعمل `border-strong`.
- `text-muted` (`#606560` في الداكن) **راسب** كنص عادي (3.33 / 2.99 / 2.69): للزخرفة فقط. النص المقروء `text-muted-readable`، والعنصر المعطّل `text-disabled` (معفى من شرط التباين).

### ألوان الوثيقة الأصلية (تبقى ظاهرة كما هي)

محفوظة حرفياً في `owner-document-palette` داخل ملف JSON وفي المعاينة. الانحراف عنها لسبب التباين فقط:

| لون الوثيقة | قيمة الوثيقة | المعتمد | السبب |
|---|---|---|---|
| `text-secondary` (داكن) | `#858985` | `#9DA29D` | ينجح لكنه على الحد (4.51 فوق `surface-secondary`)؛ المعتمد 6.17 |
| `text-muted` (داكن، للقراءة) | `#606560` | `#868B86` (`text-muted-readable`) | قيمة الوثيقة 2.69–3.33 راسبة؛ المعتمد 4.62–5.71. قيمة الوثيقة باقية في `text-muted` و`text-disabled` |

### توحيد القيم مع ملف التطبيق

قورن مع `frontend/packages/ui/src/brand/tokens.json` في الفرع `agent/frontend-lead/CASE-20261129-042` عند الالتزام `f47cf8852bdc3ca338f94d50bacc1e408de94894` (قراءة فقط). قاعدة الاختيار:

1. النص والخطوط: القيمة ذات أدنى تباين أعلى على خلفياتها (النص 4.5 فأكثر، غير النص 3 فأكثر).
2. الخلفيات: القيمة التي تعطي ألوان المقدمة المعتمدة فوقها أدنى تباين أعلى.
3. `text-muted-readable`: كلتا القيمتين تنجح، فاختيرت الأبعد عن `text-secondary` حتى لا يتساوى المستويان.
4. حالتا التمرير والتحديد: النص ينجح في الاثنين، فاختير الفرق الأوضح عن اللون الأصلي أو الخلفيات. الفروق ضعيفة (أقل من 1.2) فلا تكفي وحدها: التحديد يحتاج علامة غير لونية.

الأرقام بين القوسين على: `bg` / `surface` / `surface-secondary` المعتمدة (ولألوان الحالات رابع: خلفية الحالة نفسها). الألوان غير المذكورة متطابقة.

| الوضع | token | قيمة الهوية السابقة | قيمة التطبيق | المعتمد |
|---|---|---|---|---|
| فاتح | `bg` | `#F6F6F2` (أدنى 3.71 لألوان المقدمة فوقه) | `#F4F4F0` (أدنى 3.64 لألوان المقدمة فوقه) | `#F6F6F2` |
| فاتح | `surface-secondary` | `#ECEDE8` (أدنى 3.41 لألوان المقدمة فوقه) | `#E9EAE5` (أدنى 3.32 لألوان المقدمة فوقه) | `#ECEDE8` |
| فاتح | `border` | `#D9DBD6` (1.29 / 1.39 / 1.19) | `#D8DAD4` (1.30 / 1.41 / 1.20) | `#D8DAD4` |
| داكن | `border-strong` | `#6E726E` (4.06 / 3.64 / 3.28) | `#6B706B` (3.92 / 3.52 / 3.17) | `#6E726E` |
| فاتح | `border-strong` | `#7C807B` (3.71 / 4.01 / 3.41) | `#7C807C` (3.70 / 4.01 / 3.41) | `#7C807B` |
| فاتح | `focus` | `#121312` (17.19 / 18.62 / 15.83) | `#090A09` (18.30 / 19.83 / 16.85) | `#090A09` |
| فاتح | `text` | `#121312` (17.19 / 18.62 / 15.83) | `#090A09` (18.30 / 19.83 / 16.85) | `#090A09` |
| داكن | `text-secondary` | `#858985` (5.58 / 5.01 / 4.51) | `#9DA29D` (7.64 / 6.86 / 6.17) | `#9DA29D` |
| فاتح | `text-secondary` | `#4F534F` (7.23 / 7.83 / 6.65) | `#4C514C` (7.49 / 8.11 / 6.89) | `#4C514C` |
| داكن | `text-muted-readable` | `#8F938E` (6.36 / 5.71 / 5.13) | `#868B86` (5.71 / 5.13 / 4.62) | `#868B86` |
| فاتح | `text-muted-readable` | `#5F635F` (5.64 / 6.11 / 5.19) | `#606560` (5.49 / 5.95 / 5.06) | `#606560` |
| فاتح | `text-disabled` | `-` | `#858985` (3.28 / 3.55 / 3.02) | `#858985` |
| فاتح | `on-primary` | `#121312` (فوق خلفيته 15.75) | `#090A09` (فوق خلفيته 16.77) | `#090A09` |
| فاتح | `primary-hover` | `#B8EB00` (نص الزر 14.09، الفرق عن الرئيسي 1.19) | `#D9FF54` (نص الزر 17.36، الفرق عن الرئيسي 1.04) | `#B8EB00` |
| فاتح | `primary-active` | `#F0FFB8` (النص 18.60، الفرق عن الخلفيات 1.02 / 1.07 / 1.10) | `#EAFFA6` (النص 18.28، الفرق عن الخلفيات 1.00 / 1.09 / 1.08) | `#F0FFB8` |
| فاتح | `on-primary-active` | `#121312` (فوق خلفيته 17.47) | `#090A09` (فوق خلفيته 18.60) | `#090A09` |
| داكن | `success` | `#3DD68C` (10.57 / 9.49 / 8.54 / 8.52) | `#5FD98A` (11.12 / 9.99 / 8.98 / 8.96) | `#5FD98A` |
| فاتح | `success` | `#0B6B3A` (6.10 / 6.61 / 5.61 / 5.79) | `#0F6B36` (6.10 / 6.61 / 5.62 / 5.79) | `#0F6B36` |
| داكن | `success-surface` | `#10291D` (الحالة 8.68، النص 14.04) | `#10261A` (الحالة 8.96، النص 14.49) | `#10261A` |
| فاتح | `success-surface` | `#E3F4EA` (الحالة 5.79، النص 17.37) | `#E1F3E7` (الحالة 5.72، النص 17.16) | `#E3F4EA` |
| داكن | `warning` | `#F5B83D` (11.15 / 10.01 / 9.00 / 8.89) | `#F2B84B` (11.08 / 9.95 / 8.95 / 8.84) | `#F5B83D` |
| فاتح | `warning` | `#744A00` (7.12 / 7.71 / 6.56 / 6.81) | `#7A5200` (6.39 / 6.92 / 5.88 / 6.11) | `#744A00` |
| داكن | `warning-surface` | `#2E2410` (الحالة 8.58، النص 13.84) | `#2B2110` (الحالة 8.89، النص 14.34) | `#2B2110` |
| فاتح | `warning-surface` | `#FBF0D6` (الحالة 6.81، النص 17.50) | `#FAEFD3` (الحالة 6.74، النص 17.33) | `#FBF0D6` |
| فاتح | `danger` | `#A8261D` (6.55 / 7.09 / 6.03 / 5.97) | `#A8231A` (6.64 / 7.19 / 6.11 / 6.05) | `#A8231A` |
| داكن | `danger-surface` | `#321514` (الحالة 6.60، النص 15.20) | `#2E1614` (الحالة 6.66، النص 15.35) | `#2E1614` |
| داكن | `info` | `#6BB8FF` (9.37 / 8.42 / 7.57 / 7.86) | `#7DB8FF` (9.61 / 8.62 / 7.76 / 8.06) | `#7DB8FF` |
| فاتح | `info` | `#0A579E` (6.75 / 7.32 / 6.22 / 6.33) | `#1B5A9E` (6.46 / 6.99 / 5.94 / 6.05) | `#0A579E` |
| داكن | `info-surface` | `#10243A` (الحالة 7.62، النص 14.26) | `#111F30` (الحالة 8.06، النص 15.09) | `#111F30` |
| فاتح | `info-surface` | `#E4F0FB` (الحالة 6.33، النص 17.14) | `#E3EFFB` (الحالة 6.27، النص 17.00) | `#E4F0FB` |

### جدول المطابقة مع متغيرات التطبيق

| متغير التطبيق | token الهوية | داكن معتمد | فاتح معتمد |
|---|---|---|---|
| `--sk-color-bg-canvas` | `bg` | `#090A09` | `#F6F6F2` |
| `--sk-color-bg-surface` | `surface` | `#171817` | `#FFFFFF` |
| `--sk-color-bg-raised` | `surface-secondary` | `#202220` | `#ECEDE8` |
| `--sk-color-border-subtle` | `border` | `#303330` | `#D8DAD4` |
| `--sk-color-border-strong` | `border-strong` | `#6E726E` | `#7C807B` |
| `--sk-color-focus` | `focus` | `#F4F4F0` | `#090A09` |
| `--sk-color-text-primary` | `text` | `#F4F4F0` | `#090A09` |
| `--sk-color-text-secondary` | `text-secondary` | `#9DA29D` | `#4C514C` |
| `--sk-color-text-muted` | `text-muted-readable` | `#868B86` | `#606560` |
| `--sk-color-text-disabled` | `text-disabled` | `#606560` | `#858985` |
| `--sk-color-text-on-primary` | `on-primary` | `#090A09` | `#090A09` |
| `--sk-color-action-primary` | `primary` | `#C8FF00` | `#C8FF00` |
| `--sk-color-action-primary-hover` | `primary-hover` | `#D9FF54` | `#B8EB00` |
| `--sk-color-action-primary-active` | `primary-active` | `#28310D` | `#F0FFB8` |
| `--sk-color-action-on-primary-active` | `on-primary-active` | `#F4F4F0` | `#090A09` |
| `--sk-color-status-success-fg` | `success` | `#5FD98A` | `#0F6B36` |
| `--sk-color-status-success-bg` | `success-surface` | `#10261A` | `#E3F4EA` |
| `--sk-color-status-warning-fg` | `warning` | `#F5B83D` | `#744A00` |
| `--sk-color-status-warning-bg` | `warning-surface` | `#2B2110` | `#FBF0D6` |
| `--sk-color-status-danger-fg` | `danger` | `#FF7A70` | `#A8231A` |
| `--sk-color-status-danger-bg` | `danger-surface` | `#2E1614` | `#FBE7E5` |
| `--sk-color-status-info-fg` | `info` | `#7DB8FF` | `#0A579E` |
| `--sk-color-status-info-bg` | `info-surface` | `#111F30` | `#E4F0FB` |

- متغيرات ألوان في التطبيق **بلا مقابل** في الهوية (لم تُخترع لها قيم): `--sk-color-action-link`، `--sk-color-action-disabled-bg`، `--sk-color-action-danger`، `--sk-color-text-on-danger`، `--sk-color-status-review-fg`، `--sk-color-status-review-bg`، `--sk-color-status-neutral-fg`، `--sk-color-status-neutral-bg`، `--sk-color-chart-1`، `--sk-color-chart-2`، `--sk-color-chart-3`، `--sk-color-chart-4`، `--sk-color-chart-5`، `--sk-color-chart-6`، `--sk-color-chart-grid`. (`action-danger` يساوي حالياً `status-danger-fg`، و`action-disabled-bg` يساوي `bg-raised` القديمة، و`chart-grid` يساوي `border-subtle`.)
- إذا استهلك التطبيق `bg-raised` الفاتح المعتمد `#ECEDE8` تبقى `action-disabled-bg` و`status-neutral-bg` على `#E9EAE5`؛ القرار فيهما لقائد الواجهة. لم يُعدَّل أي ملف في التطبيق.
- token في الهوية بلا متغير في التطبيق: `text-muted` (زخرفة؛ قيمته الداكنة تساوي `text-disabled`).
- في التطبيق أيضاً مسافات وزوايا وأحجام وحركة وخط وحالات العمليات: خارج نطاق هذا المجلد.
- أسماء الهوية في CSS تبقى `--sakk-<token>`، ومطابقة `--sk-color-*` مسجلة في JSON تحت `app-css-variables`.
- في التطبيق `action-link` الفاتح `#3F5200`؛ لا مقابل له هنا. لا يُستعمل الليموني رابطاً على الفاتح.

## الليموني على الخلفيات الفاتحة (قاعدة ملزمة)

وضوح `#C8FF00` على `#FFFFFF` هو 1.18، وعلى `bg` الفاتح 1.09، وعلى `surface-secondary` 1.00 (المطلوب 3).

- **الليموني وحده ممنوع** للأيقونات ومفاتيح التشغيل والمؤشرات.
- يلزم أحد أمرين: حدّ محايد `border-strong` (`#7C807B`: 4.01 على الأبيض) حول الشكل، أو علامة لا تعتمد على اللون (رسم داكن `#090A09`، علامة صح، كلمة، خط داكن).
- الرسم أو المقبض داخل مساحة ليمونية يكون داكناً، لا أبيض.
- الأمثلة المرسومة (ممنوع / الصحيح) في قسم "الليموني على الخلفيات الفاتحة" داخل المعاينة. الأزواج مسجلة في `tokens/contrast.txt` بنوع `forbidden`.

### خريطة الترحيل المقترحة (لم تُنفَّذ)

الأسماء الجديدة في مجال `--sakk-*` المستقل فلا يتغير معنى أي token قائم. الأسماء القديمة في `frontend/apps/*/src/tokens.css` مثل `--c-*`.

| القديم | الجديد |
|---|---|
| `--c-canvas` / `--c-base` | `--sakk-bg` |
| `--c-surface` | `--sakk-surface` |
| `--c-sunk` | `--sakk-surface-secondary` |
| `--c-on-base` | `--sakk-text` |
| `--c-soft` / `--c-mute` | `--sakk-text-secondary` |
| `--c-line` / `--c-line-strong` | `--sakk-border` / `--sakk-border-strong` |
| `--c-primary` / `--c-on-primary` / `--c-primary-hover` | `--sakk-primary` / `--sakk-on-primary` / `--sakk-primary-hover` |
| `--c-primary-soft` | `--sakk-primary-active` |
| `--c-focus` | `--sakk-focus` (يصير محايداً) |
| `--c-link` | لا مقابل مباشر: على الفاتح يُستعمل `--sakk-text` مع تسطير، لا الليموني |

انتبه: `--c-primary` كان يُستعمل أيضاً لوناً للنص والروابط على الفاتح. الليموني لا يصلح لذلك، فيجب مراجعة كل استعمال قبل التبديل. هذا تغيير كاسر ويحتاج خطة ترحيل. لم يُولَّد ملف Dart.

## الخط والترخيص

الاسم محوَّل إلى مسارات (لا `<text>`) من `mobile/assets/fonts/IBMPlexSansArabic-Bold.ttf`، و`SAKK` من `SemiBold`. التشكيل بـHarfBuzz.
ما وُجد في جدول `name` داخل ملفات الخط الخمسة (الإصدار 1.101):

- nameID 0: `Copyright 2019 IBM Corp. All rights reserved.`
- nameID 14: `http://scripts.sil.org/OFL`
- nameID 13 (نص الترخيص): **غير موجود** في الملفات.

أي أن الملفات تشير إلى SIL OFL برابط، دون نص الرخصة. لا يوجد ملف `OFL.txt` بجانب الخطوط في المشروع؛ يُنصح بإضافته قبل التوزيع. `preview.html` يضمّن ملفي Regular وBold الأصليين كما هما (بلا تعديل ولا subset).

## التطبيقات الجديدة

كلها عربية RTL، النص محوّل إلى مسارات بـHarfBuzz، ومصدرها `src/apps.py`. لا بيانات تواصل: خانات بين قوسين مثل `[ رقم الهاتف ]`، والعنوان الوحيد هو نطاق الموقع المهيّأ (`SAKK_SITE_DOMAIN`).

| الملف داخل `export/` | المقاس | التحقق من مقاس المنصة |
|---|---|---|
| `store/google-play/play-icon-512` (SVG + PNG) | 512 × 512، PNG بـ32 بت مع قناة شفافية | صفحة مساعدة Google Play (قُرئت 2026-11-30): 32-bit PNG، حتى 1024KB |
| `store/google-play/feature-graphic-1024x500` | 1024 × 500، PNG بـ24 بت | الصفحة نفسها: JPEG أو 24-bit PNG |
| `social/youtube-banner-2560x1440` | 2560 × 1440، المحتوى داخل 1235 × 338 في الوسط | صفحة مساعدة YouTube (قُرئت 2026-11-30) |
| `social/profile-1080x1080` | 1080 × 1080، آمن للقص الدائري | **غير متحقق** |
| `social/facebook-cover-1640x624` | 1640 × 624 | **غير متحقق** |
| `social/x-header-1500x500` | 1500 × 500 | **غير متحقق** |
| `social/linkedin-cover-1128x191` | 1128 × 191 | **غير متحقق** |
| `email/email-header-1200x400` | 1200 × 400 (يُعرض 600 × 200) | عُرف معتمد هنا |
| `email/email-signature.html` + `signature-mark-192` | جدول HTML بنص حي؛ الصورة 192 × 192 تُعرض 72 | أرفق الصورة أو استضفها وعدّل `src` |
| `email/signature-sample-1200x360` | صورة توضيحية لشكل التوقيع | - |
| `print/agent-poster-a3`، `merchant-poster-a3` | SVG ‏297 × 420mm، معاينة PNG ‏1754 × 2480 (150dpi) | - |
| `print/agent-banner-2000x800mm`، `merchant-banner-2000x800mm` | SVG ‏2000 × 800mm، معاينة PNG ‏2000 × 800 (للشاشة فقط) | - |
| `print/letterhead-a4` | SVG ‏210 × 297mm، معاينة PNG ‏1240 × 1754 (150dpi) | - |
| `print/sakk-logo-print.pdf` | مسارات متجهة، 7 صفحات، ارتفاع الرمز 30mm | - |

لم تُجرَّب على أي منصة ولا طُبعت. توقيع البريد لم يُختبر في برامج البريد.

### ملف المطبعة

الصفحات: 1 أفقي على فاتح، 2 أفقي على داكن، 3 عمودي على فاتح، 4 عمودي على داكن، 5 أفقي أسود (رمادي)، 6 أفقي أبيض على أسود (رمادي)، 7 الرمز وحده أسود.

- **غير منفَّذ:** CMYK داخل الملف (الصفحات الملونة DeviceRGB)، وbleed، وعلامات القص، وPDF/X. ‏`TrimBox` يساوي `MediaBox`.
- ملفات SVG للملصقات واللافتات وورق المراسلات بألوان الشاشة أيضاً، بلا bleed.
- قيم CMYK التالية حسابية بلا ملف ICC:

| اللون | HEX | C / M / Y / K تقريبية | الحالة |
|---|---|---|---|
| الليموني | `#C8FF00` | 22 / 0 / 100 / 0 | CMYK تحتاج بروفة مطبعة |
| الحبر الداكن | `#090A09` | 10 / 0 / 10 / 96 | CMYK تحتاج بروفة مطبعة |
| الأبيض المائل للدفء | `#F4F4F0` | 0 / 0 / 2 / 4 | CMYK تحتاج بروفة مطبعة |

الليموني `#C8FF00` خارج ما تطبعه الأحبار الأربعة عادة؛ توقّع لوناً أبهت، واللون الخاص (spot) قرار يؤخذ مع المطبعة.

## البطاقة وصورة المشاركة

البطاقة بنسبة ISO ID-1 (85.6 × 53.98mm)، وPNG بمقاس 1011 × 638 (300dpi). بلا اسم مُصدر ولا شبكة ولا شعار شبكة، وكل البيانات وهمية. ليست ملف طباعة: بلا bleed ولا CMYK ولا مواصفات مصنع.

النسخة الليمونية `export/card/sakk-card-{front,back}-lime.svg` مشتقة من البطاقة نفسها بنفس الهندسة والأبعاد والزوايا والخطوط (الملء فقط يتغيّر): الليموني سطح، وكل ما يُكتب عليه حبر `#090A09`، والعلامة عليه حبر لا ليموني على ليموني. تُعاد بـ`python3 brand/src/card_lime.py` (بلا اعتماديات)، ومعاينتها في `export/card/preview-lime.html`. الأصل الداكن لا يُعدَّل.
صورة المشاركة `export/share/og-image-1200x630.png`: لا يقابلها ملف في المستودع (قيمة `og_image` تأتي من إعدادات الموقع).

## جدول الاستبدال

لم يُستبدل شيء. القاعدة: `brand/export/<المسار>` يستبدل `<المسار>` في المشروع.

| الملف الجديد (داخل `brand/export/`) | يستبدل |
|---|---|
| `backend/public/assets/img/brand/favicon.svg` | `backend/public/assets/img/brand/favicon.svg` |
| `backend/public/assets/img/logo.svg` | `backend/public/assets/img/logo.svg` |
| `backend/public/favicon.ico` | `backend/public/favicon.ico` |
| `backend/public/logo_mark.png` | `backend/public/logo_mark.png` |
| `frontend/apps/admin/public/favicon.svg` | `frontend/apps/admin/public/favicon.svg` |
| `frontend/apps/admin/public/logo.svg` | `frontend/apps/admin/public/logo.svg` |
| `frontend/apps/admin/public/logo_mark.png` | `frontend/apps/admin/public/logo_mark.png` |
| `frontend/apps/portal/public/assets/icons/agent/badge-96.png` | `frontend/apps/portal/public/assets/icons/agent/badge-96.png` |
| `frontend/apps/portal/public/assets/icons/agent/icon-192.png` | `frontend/apps/portal/public/assets/icons/agent/icon-192.png` |
| `frontend/apps/portal/public/assets/icons/agent/icon-512.png` | `frontend/apps/portal/public/assets/icons/agent/icon-512.png` |
| `frontend/apps/portal/public/assets/icons/agent/icon-maskable-512.png` | `frontend/apps/portal/public/assets/icons/agent/icon-maskable-512.png` |
| `frontend/apps/portal/public/assets/icons/apple-touch-icon.png` | `frontend/apps/portal/public/assets/icons/apple-touch-icon.png` |
| `frontend/apps/portal/public/assets/icons/badge-96.png` | `frontend/apps/portal/public/assets/icons/badge-96.png` |
| `frontend/apps/portal/public/assets/icons/favicon-32.png` | `frontend/apps/portal/public/assets/icons/favicon-32.png` |
| `frontend/apps/portal/public/assets/icons/favicon.svg` | `frontend/apps/portal/public/assets/icons/favicon.svg` |
| `frontend/apps/portal/public/assets/icons/icon-192.png` | `frontend/apps/portal/public/assets/icons/icon-192.png` |
| `frontend/apps/portal/public/assets/icons/icon-512.png` | `frontend/apps/portal/public/assets/icons/icon-512.png` |
| `frontend/apps/portal/public/assets/icons/icon-maskable-512.png` | `frontend/apps/portal/public/assets/icons/icon-maskable-512.png` |
| `frontend/apps/portal/public/assets/icons/merchant/badge-96.png` | `frontend/apps/portal/public/assets/icons/merchant/badge-96.png` |
| `frontend/apps/portal/public/assets/icons/merchant/icon-192.png` | `frontend/apps/portal/public/assets/icons/merchant/icon-192.png` |
| `frontend/apps/portal/public/assets/icons/merchant/icon-512.png` | `frontend/apps/portal/public/assets/icons/merchant/icon-512.png` |
| `frontend/apps/portal/public/assets/icons/merchant/icon-maskable-512.png` | `frontend/apps/portal/public/assets/icons/merchant/icon-maskable-512.png` |
| `frontend/apps/site/public/logo-mark-1024.png` | `frontend/apps/site/public/logo-mark-1024.png` |
| `frontend/apps/site/public/logo-mark.png` | `frontend/apps/site/public/logo-mark.png` |
| `frontend/apps/site/public/logo.png` | `frontend/apps/site/public/logo.png` |
| `frontend/apps/site/public/logo.svg` | `frontend/apps/site/public/logo.svg` |
| `mobile/android/app/src/main/res/drawable-hdpi/ic_stat_sakk.png` | `mobile/android/app/src/main/res/drawable-hdpi/ic_stat_sakk.png` |
| `mobile/android/app/src/main/res/drawable-mdpi/ic_stat_sakk.png` | `mobile/android/app/src/main/res/drawable-mdpi/ic_stat_sakk.png` |
| `mobile/android/app/src/main/res/drawable-nodpi/splash_mark.png` | `mobile/android/app/src/main/res/drawable-nodpi/splash_mark.png` |
| `mobile/android/app/src/main/res/drawable-xhdpi/ic_stat_sakk.png` | `mobile/android/app/src/main/res/drawable-xhdpi/ic_stat_sakk.png` |
| `mobile/android/app/src/main/res/drawable-xxhdpi/ic_stat_sakk.png` | `mobile/android/app/src/main/res/drawable-xxhdpi/ic_stat_sakk.png` |
| `mobile/android/app/src/main/res/drawable-xxxhdpi/ic_stat_sakk.png` | `mobile/android/app/src/main/res/drawable-xxxhdpi/ic_stat_sakk.png` |
| `mobile/android/app/src/main/res/mipmap-hdpi/ic_launcher.png` | `mobile/android/app/src/main/res/mipmap-hdpi/ic_launcher.png` |
| `mobile/android/app/src/main/res/mipmap-hdpi/ic_launcher_background.png` | `mobile/android/app/src/main/res/mipmap-hdpi/ic_launcher_background.png` |
| `mobile/android/app/src/main/res/mipmap-hdpi/ic_launcher_foreground.png` | `mobile/android/app/src/main/res/mipmap-hdpi/ic_launcher_foreground.png` |
| `mobile/android/app/src/main/res/mipmap-hdpi/ic_launcher_monochrome.png` | `mobile/android/app/src/main/res/mipmap-hdpi/ic_launcher_monochrome.png` |
| `mobile/android/app/src/main/res/mipmap-hdpi/ic_launcher_round.png` | `mobile/android/app/src/main/res/mipmap-hdpi/ic_launcher_round.png` |
| `mobile/android/app/src/main/res/mipmap-mdpi/ic_launcher.png` | `mobile/android/app/src/main/res/mipmap-mdpi/ic_launcher.png` |
| `mobile/android/app/src/main/res/mipmap-mdpi/ic_launcher_background.png` | `mobile/android/app/src/main/res/mipmap-mdpi/ic_launcher_background.png` |
| `mobile/android/app/src/main/res/mipmap-mdpi/ic_launcher_foreground.png` | `mobile/android/app/src/main/res/mipmap-mdpi/ic_launcher_foreground.png` |
| `mobile/android/app/src/main/res/mipmap-mdpi/ic_launcher_monochrome.png` | `mobile/android/app/src/main/res/mipmap-mdpi/ic_launcher_monochrome.png` |
| `mobile/android/app/src/main/res/mipmap-mdpi/ic_launcher_round.png` | `mobile/android/app/src/main/res/mipmap-mdpi/ic_launcher_round.png` |
| `mobile/android/app/src/main/res/mipmap-xhdpi/ic_launcher.png` | `mobile/android/app/src/main/res/mipmap-xhdpi/ic_launcher.png` |
| `mobile/android/app/src/main/res/mipmap-xhdpi/ic_launcher_background.png` | `mobile/android/app/src/main/res/mipmap-xhdpi/ic_launcher_background.png` |
| `mobile/android/app/src/main/res/mipmap-xhdpi/ic_launcher_foreground.png` | `mobile/android/app/src/main/res/mipmap-xhdpi/ic_launcher_foreground.png` |
| `mobile/android/app/src/main/res/mipmap-xhdpi/ic_launcher_monochrome.png` | `mobile/android/app/src/main/res/mipmap-xhdpi/ic_launcher_monochrome.png` |
| `mobile/android/app/src/main/res/mipmap-xhdpi/ic_launcher_round.png` | `mobile/android/app/src/main/res/mipmap-xhdpi/ic_launcher_round.png` |
| `mobile/android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png` | `mobile/android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png` |
| `mobile/android/app/src/main/res/mipmap-xxhdpi/ic_launcher_background.png` | `mobile/android/app/src/main/res/mipmap-xxhdpi/ic_launcher_background.png` |
| `mobile/android/app/src/main/res/mipmap-xxhdpi/ic_launcher_foreground.png` | `mobile/android/app/src/main/res/mipmap-xxhdpi/ic_launcher_foreground.png` |
| `mobile/android/app/src/main/res/mipmap-xxhdpi/ic_launcher_monochrome.png` | `mobile/android/app/src/main/res/mipmap-xxhdpi/ic_launcher_monochrome.png` |
| `mobile/android/app/src/main/res/mipmap-xxhdpi/ic_launcher_round.png` | `mobile/android/app/src/main/res/mipmap-xxhdpi/ic_launcher_round.png` |
| `mobile/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png` | `mobile/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png` |
| `mobile/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_background.png` | `mobile/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_background.png` |
| `mobile/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_foreground.png` | `mobile/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_foreground.png` |
| `mobile/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_monochrome.png` | `mobile/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_monochrome.png` |
| `mobile/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_round.png` | `mobile/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_round.png` |
| `mobile/assets/images/logo.png` | `mobile/assets/images/logo.png` |
| `mobile/assets/images/logo_512.png` | `mobile/assets/images/logo_512.png` |
| `mobile/assets/images/logo_mark.png` | `mobile/assets/images/logo_mark.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Contents.json` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Contents.json` (مطابق دون تغيير) |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-1024x1024@1x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-1024x1024@1x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-20x20@1x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-20x20@1x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-20x20@2x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-20x20@2x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-20x20@3x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-20x20@3x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-29x29@1x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-29x29@1x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-29x29@2x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-29x29@2x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-29x29@3x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-29x29@3x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-40x40@1x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-40x40@1x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-40x40@2x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-40x40@2x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-40x40@3x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-40x40@3x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-60x60@2x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-60x60@2x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-60x60@3x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-60x60@3x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-76x76@1x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-76x76@1x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-76x76@2x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-76x76@2x.png` |
| `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-83.5x83.5@2x.png` | `mobile/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-83.5x83.5@2x.png` |
| `mobile/ios/Runner/Assets.xcassets/LaunchImage.imageset/LaunchImage.png` | `mobile/ios/Runner/Assets.xcassets/LaunchImage.imageset/LaunchImage.png` |
| `mobile/ios/Runner/Assets.xcassets/LaunchImage.imageset/LaunchImage@2x.png` | `mobile/ios/Runner/Assets.xcassets/LaunchImage.imageset/LaunchImage@2x.png` |
| `mobile/ios/Runner/Assets.xcassets/LaunchImage.imageset/LaunchImage@3x.png` | `mobile/ios/Runner/Assets.xcassets/LaunchImage.imageset/LaunchImage@3x.png` |
| `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_1024.png` | `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_1024.png` |
| `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_128.png` | `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_128.png` |
| `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_16.png` | `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_16.png` |
| `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_256.png` | `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_256.png` |
| `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_32.png` | `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_32.png` |
| `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_512.png` | `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_512.png` |
| `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_64.png` | `mobile/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_64.png` |
| `mobile/web/favicon.png` | `mobile/web/favicon.png` |
| `mobile/web/icons/Icon-192.png` | `mobile/web/icons/Icon-192.png` |
| `mobile/web/icons/Icon-512.png` | `mobile/web/icons/Icon-512.png` |
| `mobile/web/icons/Icon-maskable-192.png` | `mobile/web/icons/Icon-maskable-192.png` |
| `mobile/web/icons/Icon-maskable-512.png` | `mobile/web/icons/Icon-maskable-512.png` |
| `mobile/web/icons/apple-touch-icon.png` | `mobile/web/icons/apple-touch-icon.png` |
| `mobile/windows/runner/resources/app_icon.ico` | `mobile/windows/runner/resources/app_icon.ico` |

ملفات في `export/` لا مقابل لها حالياً (جديدة): `card/`، `general/`، `share/`، `small/`، `store/`، `social/`، `email/`، `print/` (54 ملفاً).

ملفات صور حالية **بلا بديل** (عمداً): `mobile/assets/images/cards/visa.svg` و`mastercard.svg` (علامتا شبكتي بطاقات لطرف ثالث؛ لم تُستعمل). صور `mobile/test/goldens/` لقطات اختبار لا أصول علامة؛ ستحتاج تحديثاً بعد أي استبدال يظهر فيها.

### يجب تغييرها مع الاستبدال (ليست صوراً؛ لم تُعدَّل)

| الملف | السبب |
|---|---|
| `mobile/android/app/src/main/res/values/colors.xml` | `sakk_splash_bg` و`sakk_crimson` قيمتهما `#85001B`. الرمز الليموني على الشاشة الافتتاحية يحتاج خلفية `#090A09` |
| `mobile/android/app/src/main/AndroidManifest.xml` | لون الإشعار يشير إلى `sakk_crimson` |
| `mobile/ios/Runner/Base.lproj/LaunchScreen.storyboard` | خلفية قرمزية؛ تُستبدل مع `LaunchImage` معاً |
| `mobile/web/manifest.json` و`mobile/web/index.html` | `theme_color` / `background_color` |
| `frontend/apps/{site,portal,web}/index.html` | `theme-color` |
| `backend/app/Domains/Company/Http/Controllers/PortalPwaController.php` | اللون القديم في manifest البوابة |
| قوالب البريد وصفحات الأخطاء في `backend/resources/` و`backend/public/pages/pages.css` | اللون القديم |
| ملفات tokens/theme في `frontend/` و`mobile/lib/core/theme/` | اللون القديم (انظر خريطة الترحيل) |

### رموز قديمة مرسومة داخل الكود (لا يحلها استبدال الصور)

- `frontend/apps/portal/src/components/BrandMark.tsx` (ومن يستعمله) و`LogoMark` في `frontend/apps/portal/src/pages/Login.tsx`.
- `frontend/apps/portal/index.html:27` (الرمز القديم مرسوم inline داخل شاشة التحميل الأولى).
- `mobile/lib/features/cards/presentation/widgets/sakk_mark.dart` (رمز وجه البطاقة داخل التطبيق).

قائمة ملفات اللون القديم هنا ليست حصرية؛ يُعاد البحث عن `85001B` عند الترحيل.

## ملاحظات على الأيقونات

- Android adaptive: كل رؤوس الرمز داخل دائرة قطرها 60dp من 108dp (الحد 66dp). `round` والتقليدية على خلفية `#090A09`.
- maskable داخل دائرة 80%. أيقونتا الوكيل والتاجر تحتفظان بشارة تمييز محايدة (مصرف / متجر) مرسومة من جديد.
- ملفات `badge-96.png` الثلاثة أحادية بيضاء على شفاف.
- iOS بلا قناة شفافية، و`Contents.json` مطابق للموجود.
- لم تُختبر الأيقونات على جهاز أو محاكي أو بناء فعلي.

## التراجع

كل المحتوى داخل `brand/`: حذف المجلد أو `git revert` لالتزامه يزيله دون أي أثر على المشروع.
