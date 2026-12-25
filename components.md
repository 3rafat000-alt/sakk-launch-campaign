# components.md — مكوّنات واجهة صكّ وحالاتها

> مصدر المكوّنات: `SAKK/frontend/ui/src/components/ui/` (حزمة `@sakk/ui`، `shadcn/ui` بنمط `new-york`، Tailwind CSS v4، RTL-first).
> نظام التصميم: `references/docs/design-system.md`. التوكنات: `assets/tokens/sakk-brand.tokens.json` و`assets/tokens/sakk-scale.tokens.json`.
> هذا الملف مرجع للشكل والحالات لتصمّم صور الحملة بنفس لغة الواجهة — الالتزام بالألوان والخط والشعار في `brand.md` مقدم على أي شيء هنا.

## 0. القواعد المشتركة لكل المكوّنات

| القاعدة | القيمة |
|---|---|
| الزاوية | `4px` لكل سطح صندوقي (قرار المالك 2026-12-23) — `--radius: 0.25rem` في `SAKK/frontend/ui/src/styles/globals.css`؛ الدوائر الحقيقية `999` |
| الحد | `1px` دائماً — شفاف على العناصر الممتلئة؛ الحد الظاهر محايد `border` (`#303330` داكن / `#D8DAD4` فاتح) أو `border-strong` (`#6E726E` / `#7C807B`) |
| الحدود الملوّنة | **ممنوعة** — لا حدود بلون الرئيسي أو الحالات |
| التركيز (`focus-visible`) | `outline 1px` بلون `ring/60` + `outline-offset 2px` |
| الأيقونات | `lucide-react` `^1.94.0` — `size-4` (16px) داخل الأزرار، `size-5` (20px) في التنقل السريع، سماكة 1.5–2px، أطراف مستديرة |
| الانتقالات | `transition-colors` بزمن `150ms` — ألوان فقط، لا حركة أبعاد |
| حالات المحتوى | أربع حالات لكل شاشة: تحميل (Skeleton) · فراغ (EmptyState) · خطأ (ErrorState + إعادة المحاولة) · نجاح/بيانات |
| الهاتف/اللمس | أصغر هدف لمس `48px` (`SakSize.touchTarget = 48`) |
| النص | `IBM Plex Sans Arabic` 400/500/600/700؛ بلا `letter-spacing` على العربية |
| الاتجاه | `dir="rtl"` — استعمل الخصائص المنطقية (`ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) |

ارتفاعات العناصر الرسمية: `buttonSm 36px` · `buttonMd 44px` · `buttonLg 52px` · `touchTarget 48px` · `focusRing 2px` · `focusOffset 2px`.

## 1. الأزرار — `Button` (`button.tsx`)

- **الارتفاع الافتراضي:** `44px` (`h-11`) — `px-6`.
- **النبض المشترك:** `inline-flex items-center justify-center gap-2 rounded-control border text-sm font-medium leading-none whitespace-nowrap` (الوزن يصبح `font-semibold` في `default` و`destructive`).
- **الأنواع (`variant`):**

| variant | الخلفية | النص | الحد | الاستعمال |
|---|---|---|---|---|
| `default` | `primary` `#C8FF00` | `primary-foreground` `#090A09` | شفاف | **الدعوة الأساسية** — `ابدأ الآن` |
| `destructive` | `destructive` (`#FF7A70` داكن / `#A8231A` فاتح) | `destructive-foreground` (`#090A09` داكن / `#FFFFFF` فاتح) | شفاف | إجراء خطر |
| `outline` | `background` | `foreground` | `border` | إجراء ثانوي — مثل `تعرّف على المنتجات` |
| `secondary` | `secondary` (`#202220` داكن / `#ECEDE8` فاتح) | `secondary-foreground` | شفاف | إجراء ثانوي ممتلئ |
| `ghost` | شفاف | `foreground` | شفاف | إجراء خفيف — مثل زر الثيم |
| `quiet` | شفاف | `muted-foreground` | شفاف | إجراء باهت |
| `link` | شفاف | `foreground` مع تسطير عند hover | شفاف | رابط نصي |

- **القياسات (`size`):** `default` = `h-11 (44px) px-6` · `sm` = `h-9 (36px) px-4` · `lg` = `h-13 (52px) px-6` · `icon` = `36×36` · `inline` = بلا ارتفاع ثابت.
- **الحالات:**
  - `hover`: في `default` → `primary-hover` (`#D9FF54` داكن / `#B8EB00` فاتح)؛ في `outline` → `accent`؛ في `ghost` → `accent`.
  - `active`: في `default` → `primary-active` (`#28310D` داكن / `#F0FFB8` فاتح) والنص `on-primary-active` (`#F4F4F0` داكن / `#090A09` فاتح)؛ في `destructive` → `destructive/80`.
  - `focus-visible`: إطار 1px بلون `ring/60` بإزاحة 2px.
  - `disabled`: `opacity-50` + `pointer-events-none`.
  - `aria-invalid`: حدّ `destructive`.
- **قاعدة المحاذاة:** لا `margin` على الزر؛ المجموعة تملك الفجوة (`gap-2` = 8px).
- **قاعدة الحملة:** زر الدعوة في كل تصميم تسويقي هو `default` ليموني بنص حبر `#090A09` — بلا حد وبلا ظل.

## 2. الحقول والمدخلات

### `Input` (`input.tsx`)
- `h-11` (44px) — `w-full` — `px-4 py-2` — نص `text-base` ثم `text-sm` من `md` — خلفية شفافة — حد `border-input` (`#303330` داكن / `#D8DAD4` فاتح) — زاوية `rounded-lg` (=4px بالتوكن).
- الحالات: `placeholder` بلون `muted-foreground` · `hover` حد `border-strong/70` · `focus-visible` إطار `ring/60` 1px بإزاحة 2px · `aria-invalid` حدّ `destructive` · `disabled` `opacity-50` و`cursor-not-allowed`.

### `Textarea` (`textarea.tsx`)
- نفس لغة `Input`: حد 1px، زاوية 4px، خلفية شفافة، `aria-invalid`، `disabled`.

### `Select` (`select.tsx`)
- مبني على Radix Select: `SelectTrigger` (نفس شكل `Input`)، `SelectContent` (`bg-popover`، حد، ظل ناعم مسموح في طبقات القوائم فقط)، `SelectItem`، `SelectLabel`، `SelectSeparator`.

### `Field` + `Label` (`field.tsx` · `label.tsx`)
- `Field` = عمود بفجوة `8px`: `Label` → الحقل → (خطأ أو تلميح).
- الخطأ: `role="alert"` — `text-destructive text-xs leading-relaxed`.
- التلميح: `text-muted-foreground text-xs leading-relaxed`.
- إلزامي: نجمة `*` بلون `destructive` بعد التسمية.

### `Checkbox` (`checkbox.tsx`)
- مربع `16×16` (`size-4`)، زاوية 4px، حد `input`.
- `checked` / `indeterminate`: خلفية `primary` `#C8FF00`، علامة `primary-foreground` `#090A09`، حد `primary`.
- hover: حد `border-strong/70`؛ focus: إطار `ring/60`؛ disabled: `opacity-50`.

### `RadioGroup` (`radio-group.tsx`)
- عنصر دائري بحدّ، نقطة `primary` عند الاختيار.

### `Switch` (`switch.tsx`)
- `h-5 w-9` (20×36px) — خلفية `primary` عند `checked`، وخلفية `input` عند `unchecked`؛ المقبض `size-4` دائري `bg-background`؛ يتحرك يساراً في RTL عند `checked`؛ focus: إطار `ring/60`؛ disabled: `opacity-50`.

### `OtpInput` (`otp-input.tsx`)
- إدخال رمز التحقق (OTP) بخانات منفصلة — يُستخدم في التحقق بخطوتين واستعادة كلمة المرور.

### `PasswordInput` (`password-input.tsx`)
- حقل كلمة المرور مع زر إظهار/إخفاء (أيقونة عين) — داخل نفس إطار `Input`.

### نصوص التحقق الشائعة (من التطبيق)
- `تعذّر تحميل ...` — `تحقّق من اتصالك ثم أعد المحاولة.`
- `إعادة المحاولة` — زر الإعادة الافتراضي.
- `جارٍ الإرسال...` · `جارٍ البحث...` · `جارٍ التحديد...` — حالات الانتظار.
- `0/140` — عدّاد الحد الأقصى في حقول الملاحظة (مثال: ملاحظة التحويل، حد 140).

## 3. الوسوم والشارات

### `ToggleChip` (`toggle-chip.tsx`) — عنصر فلترة/اختيار تفاعلي
- الهندسة: `h-9 (36px)` + `px-4` + `text-xs font-medium` — ثابتة لكل الألوان.
- غير نشط (`active=false`): حد `border` محايد + نص `muted-foreground` + hover `accent`.
- نشط (`active=true`): يغيّر **الملء** لا الحد:
  - `tone="neutral"`: `primary` `#C8FF00` + نص `#090A09` (hover `primary-hover`).
  - `tone="success"`: `success/15` + نص `success`.
  - `tone="warning"`: `warning/15` + نص `warning`.
  - `tone="danger"`: `destructive/15` + نص `destructive`.
- disabled: `opacity-50`؛ focus: إطار `ring/60`.

### `Tag` (`tag.tsx`) — وسم سلبي ملتصق بالمحتوى
- المقاسات: `tag` = `h-6 px-2 text-xs font-medium` · `counter` = `h-5 min-w-5 px-1 text-[10px] font-semibold tabular-nums`.
- الألوان (`tone`): `neutral` (bg `secondary` + نص `secondary-foreground`) · `primary` (bg `primary` + نص `#090A09`) · `success` / `warning` / `danger` / `info` (لون الحالة بشفافية `/15` + نص نفس اللون) · `outline` (حد `border` + نص `muted-foreground`) · `inherit`.
- الأيقونة داخل الوسم `size-3`.

### `Badge` (`badge.tsx`)
- `inline-flex w-fit items-center gap-1 rounded-control border px-2 py-0.5 text-xs font-medium`.
- `variant`: `default` (ليموني + حبر) · `secondary` (سطح ثانوي) · `destructive` · `outline`.

### `StatusBadge` (`status-badge.tsx`)
- `rounded-control px-2 py-0.5 text-xs font-medium` — ألوان: `neutral` (bg secondary) · `primary` · `success` / `warning` / `danger` / `info` (bg `<tone>/15` + نص `<tone>`).
- تُستعمل لعرض حالة السجل بيانات (مثال حرفي من التطبيق: `نشطة`، `مكتملة`، `قيد الانتظار`، `قيد التنفيذ`، `لم تكتمل`، `مرفوضة`، `أُلغيت`، `قيد المراجعة`، `معكوس`، `مسترد`).

## 4. الأسطح والعرض

### `Card` (`card.tsx`) — **مسطّح بالتصميم**
- `flex flex-col gap-4 py-4` — **بلا خلفية، بلا حد، بلا ظل، بلا زاوية**.
- أجزاؤه: `CardHeader` (عمود `gap-1.5 px-4`) · `CardTitle` (`leading-none font-semibold`) · `CardDescription` (`text-muted-foreground text-sm`) · `CardContent` (`px-4`) · `CardFooter` (`flex items-center px-4`).
- قاعدة المسافات: `Card` يملك الحشو العمودي فقط (`py-4`)؛ وكل جزء يملك `px-4`.

### `SectionCard` (`section-card.tsx`)
- قسم مسطّح بعنوان اختياري `h2` بحجم `text-sm font-semibold` ووصف `text-xs text-muted-foreground` ومدخل إجراءات (`actions`).

### `Stat` و`StatStrip` (`stat.tsx`)
- `Stat`: تسمية `text-[11px] font-medium text-muted-foreground` — قيمة `text-lg font-bold tabular-nums` — تلميح `text-[11px] text-muted-foreground` — حشو `px-4 py-3`.
- `StatStrip`: شريط أرقام مسطح بحدّين علوي وسفلي (`border-y`) وفواصل منطقية بين الأعمدة — بلا بطاقات.

### `PageHeader` (`page-header.tsx`) — رأس الصفحة الموحّد
- `h1`: `text-2xl leading-tight font-semibold tracking-tight text-balance`.
- وصف: `text-sm leading-relaxed text-muted-foreground max-w-prose`.
- مسار تنقّل (`breadcrumb`) اختياري `text-xs` + فتحة إجراءات `flex items-center gap-2`.
- **مسطّح — بلا خلفية ولا بطاقة.**

### `SectionHeader` (`section-header.tsx`)
- عنوان قسم + وصف اختياري + إجراء اختياري.

### `DetailList` / `DetailItem` (`detail-list.tsx`)
- `dl` بعمود `grid gap-3`؛ كل بند: تسمية `text-xs text-muted-foreground` وقيمة `text-sm font-medium`.

### `Separator` · `Progress` · `Avatar`
- `Separator`: خط شعري `1px`.
- `Progress`: شريط تقدّم بسيط بلون الرئيسي على خلفية محايدة.
- `Avatar`: دائرة، صورة أو أحرف أولى، بحجم متغيّر.

## 5. التنقّل والهيكل

### هيكل تطبيق الويب (AppShell)
- سطح المكتب: شريط جانبي يميناً فيه:
  - القفل الأفقي للشعار أعلى (الرمز ليموني على الداكن / حبر على الفاتح).
  - الوجهات الرئيسية: `الرئيسية` · `الأموال` · `النشاط` · `البطاقات` · `الحساب`.
  - قسم `اختصارات`: `تحويل أموال` · `طلبات الدفع` · `الإيداع والسحب` · `الأمان` · `الدعم`.
  - رأس الصفحة: اسم المستخدم الأول + البريد + جرس الإشعارات + زر تبديل الثيم (أيقونة شمس/قمر — `الوضع الفاتح` / `الوضع الداكن`).
  - تذييل الشريط: `SAKK © 2026`.
- الهاتف: شريط تنقّل سفلي — العناصر من `Destinations`: `الرئيسية` · `المال` · `النشاط` · `الحساب` (في تطبيق Flutter)؛ و`BottomNav` (`bottom-nav.tsx`) `aria-label="التنقل الرئيسي"`، حد علوي `border-t`، خلفية `background/95` مع `backdrop-blur`، العنصر النشط: `text-foreground` وخط علوي `h-0.5 bg-primary`، التسمية `11px`.

### `Tabs` (`tabs.tsx`)
- `TabsList`: `h-9` — `bg-muted` — `rounded-lg` — `p-[3px]`.
- `TabsTrigger`: `text-sm font-medium` — نشط: `bg-background` (داكن: `bg-input/30` ونص `foreground`).
- `TabsContent`: `flex-1`.

### `Breadcrumb` · `Pagination`
- `PaginationPrevious`: `السابق` + سهم; `PaginationNext`: `التالي` + سهم.

## 6. الحوارات والطبقات

### `Dialog` (`dialog.tsx`)
- الطبقة: `bg-background/80 backdrop-blur-sm`.
- المحتوى: `bg-popover` — `rounded-lg` (4px) — حد `1px` — `p-6` — `shadow-lg` — `max-w-lg` — زر إغلاق `aria-label="إغلاق"` أعلى اليمين.
- الأجزاء: `DialogHeader` · `DialogTitle` · `DialogDescription` · `DialogFooter`.

### `Sheet` (`sheet.tsx`)
- انزلاق من `right` (افتراضي) / `left` / `top` / `bottom` — `bg-background` — `shadow-lg` — الجانبي بعرض `75%` وبحد أقصى `sm:max-w-sm`؛ العلوي والسفلي `max-h-[85dvh]`.
- زر الإغلاق `aria-label="إغلاق"`.

### `BottomSheet` (`bottom-sheet.tsx`)
- ورقة سفلية متحكَّم بها للهاتف: مقبض `h-1 w-10`، `rounded-t-xl`، `max-h-[85dvh]`، حشو آمن للأسفل، عنوان + وصف + محتوى + تذييل — إغلاق بلمس الخلفية أو Escape.

### `DropdownMenu` · `Tooltip` · `Sonner` (toast)
- قوائم منسدلة، تلميحات، وإشعارات منبثقة — كلها مسطّحة بحدود محايدة.

## 7. الجدول — `Table` (`table.tsx`)

- غلاف `overflow-x-auto` — جدول `w-full text-sm` — رؤوس `h-10 px-2 text-start font-medium` — خلايا `p-2` — صفوف يفصلها `border-b` مع `hover:bg-hover-tint` — تذييل `bg-muted/50 border-t`.

## 8. حالات المحتوى

| المكوّن | الملف | الشكل والحالات |
|---|---|---|
| `Skeleton` | `skeleton.tsx` | كتل بلون محايد متحركة للتحميل — تُستخدم أثناء جلب البيانات |
| `EmptyState` | `empty-state.tsx` | إطار متقطّع `border-dashed rounded-xl p-10` — أيقونة `size-8` بلون `muted-foreground` — عنوان `font-medium` — وصف `text-sm muted` — إجراء اختياري |
| `ErrorState` | `error-state.tsx` | إطار `border-destructive/40` وخلفية `bg-destructive/5` — `rounded-xl p-10` — أيقونة تحذير — العنوان الافتراضي الحرفي `حدث خطأ` — وصف `text-sm muted` — إجراء (مثل `إعادة المحاولة`) |
| `Alert` | `alert.tsx` | `rounded-lg border px-4 py-3 text-sm` — `default` (خلفية `card`) أو `destructive` (نص `destructive`) + `AlertTitle` / `AlertDescription` |
| `UnavailableNotice` | `unavailable-notice.tsx` | شاشة كاملة للبيئة غير المثبتة: `BrandLockup` + شارة `بيئة تشغيل · قبل التنصيب` + العنوان الافتراضي `قريباً` + الوصف `المنصة غير مثبتة بعد. أكمل معالج التنصيب أولاً، ثم عد إلى هذه الصفحة.` + زر `فتح معالج التنصيب` + تذييل `صكّ — منصة الدفع والتحويل والبطاقات` |
| `Progress` | `progress.tsx` | شريط تقدّم بسيط |

نصوص حالات شائعة في التطبيق (حرفية):
- `تعذّر تحميل المحافظ` / `تحقّق من اتصالك ثم أعد المحاولة.` / `إعادة المحاولة`
- `لا توجد محافظ` / `تُنشأ محفظتك تلقائياً عند أول استخدام، أو أنشئها الآن.`
- `تعذّر تحميل البطاقات` · `لا توجد بطاقات بعد` · `أصدر بطاقتك الافتراضية الأولى للدفع عبر الإنترنت.`
- `تعذّر تحميل عمليات` · `لا توجد عمليات مطابقة` · `جرّب تغيير الفلاتر أو مسحها لعرض كل العمليات.`
- `تعذّر تحميل الإشعارات` · `لا إشعارات بعد` · `ستصلك هنا تنبيهات الأموال والأمان والحساب.`
- `تعذّر تحميل التذاكر` · `لا توجد تذاكر` · `عندما تفتح تذكرة ستتابعها من هنا.`
- `تعذّر تحميل طلبات الدفع` · `لا توجد طلبات واردة` · `عندما يوجّه إليك أحد طلب دفع ستجده هنا.` · `لا توجد طلبات صادرة` · `أنشئ طلب دفع وشارك رابطه أو وجّهه إلى مستخدم.`
- `لا رسوم معلنة` · `لم يُنشر جدول رسوم بعد. تواصل مع الدعم إن كنت تتوقع رسوماً لعملية ما.`

## 9. الأيقونات

- المكتبة: `lucide-react` `^1.94.0` (`SAKK/frontend/ui/package.json`).
- الشكل: أيقونات خطية، سماكة `1.5–2px`، أطراف مستديرة، بلا تعبئة.
- الأحجام: `size-3` (12px) داخل الوسوم، `size-4` (16px) داخل الأزرار والحقول، `size-5` (20px) في التنقل السريع والشريط السفلي، `size-8` (32px) في حالات الفراغ/الخطأ.
- الألوان: بلون النص المحيط (رمادي `text-muted-foreground` أو `foreground`)، والليموني `brand-mark` على الداكن فقط؛ داخل مساحة ليمونية: `#090A09`.
- الأسماء المستعملة في الموقع: `wallet` · `transfer` · `card` · `cash` · `store` · `shield` · `lock` · `id-card` · `alert` · `receipt` · `user` · `arrow-left-right` · `credit-card` · `banknote` · `eye` · `chat` · `badge-check` · `smartphone` · `fingerprint` · `life-buoy` · `key` · `list` · `handcoins` · `shield-check` · `arrow-down-to-line` · `arrow-up-from-line` · `send` · `chevron-left` · `chevron-right` · `sun` · `moon` · `triangle-alert` · `check` · `minus`.
- في Canva: استخدم عناصر خطية فقط بنفس السماكة والأطراف المستديرة؛ لا إيموجي ولا أيقونات ملونة أو clip-art. (قائمة مفصلة في `assets/icons/README.md`.)

## 10. قواعد خاصة بالتصاميم التسويقية (كيف تُترجم المكوّنات إلى كانفا)

1. الأزرار تظهر كأشكال مسطحة: `#C8FF00` + نص `#090A09`، زاوية `4px × k`، بلا حد وبلا ظل.
2. الأرقام/الإحصاءات تظهر كأعمدة مفصولة بخطوط شعرية `1px` (`StatStrip`) — بلا بطاقات ولا خلفيات لكل رقم.
3. كل قوائم الخدمات/المبادئ تُبنى كصفوف مسطّحة تفصلها خطوط شعرية `#303330` (داكن) أو `#D8DAD4` (فاتح) — لا حاويات مستديرة.
4. الحالات (نجاح/تحذير/خطر/معلومة) تظهر فقط بألوان `-surface` الخاصة بها عند الحاجة — ولا تُستعمل ليمونياً.
5. الأيقونات خطية رمادية (`#9DA29D` على الداكن / `#4C514C` على الفاتح) أو حبر `#090A09` داخل مساحة ليمونية.
6. لا تُظهر واجهات داخل أجهزة هواتف، ولا نوافذ منبثقة مزخرفة، ولا بطاقات واجهة — الشاشات تُجسَّد كتركيب مسطّح من خطوط ونصوص فقط.
7. أي عنصر قيمة في جدول بلا بيانات حقيقية يُكتب `—` ولا تُختلق أرقام مبالغ.
