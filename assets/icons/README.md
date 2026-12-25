# assets/icons/README.md — دليل الأيقونات

**المصدر الرسمي للأيقونات في صكّ:** حزمة `lucide-react` الإصدار `^1.94.0` (مُسجّلة في `SAKK/frontend/ui/package.json`).

## القواعد
- الأيقونات **خطية فقط** — سماكة `1.5–2px` — أطراف مستديرة — بلا تعبئة (outline).
- الأحجام:
  - `size-3` = `12px` داخل الوسوم الصغيرة
  - `size-4` = `16px` داخل الأزرار والحقول
  - `size-5` = `20px` في التنقل السريع والشريط السفلي
  - `size-8` = `32px` في حالتَي الفراغ والخطأ
- الألوان:
  - على الداكن: `text-muted-foreground` (`#9DA29D`) للأيقونة المحايدة، `foreground` (`#F4F4F0`) للأساسية، `primary` (`#C8FF00`) للأيقونة النشطة في التنقل فقط.
  - على الفاتح: `#4C514C` للمحايدة و`#090A09` للأساسية — **لا أيقونة ليمونية على الفاتح**.
  - داخل مساحة ليمونية: الأيقونة **حبر `#090A09`** دائماً، لا أبيض.
- لا إيموجي، ولا أيقونات ملونة، ولا clip-art، ولا أيقونات ثلاثية الأبعاد أو ظلال.

## الأسماء الأكثر استعمالاً (من الشيفرة الفعلية)
- المحفظة والأموال: `Wallet` · `Send` · `ArrowLeftRight` · `ArrowDownLeft` · `ArrowUpRight` · `ArrowDownToLine` · `ArrowUpFromLine` · `CreditCard` · `Banknote` · `HandCoins` · `ReceiptText` · `Receipt` · `Coins` · `Percent` · `Calculator`
- الأمان والهوية: `ShieldCheck` · `Shield` · `ShieldAlert` · `Lock` · `LockKeyhole` · `KeyRound` · `Fingerprint` · `BadgeCheck` · `ScanFace` · `Smartphone` · `Activity` · `Ban` · `Scale` · `Gavel`
- التجار والوكلاء: `Store` · `Handshake` · `Building2` · `MapPin` · `Megaphone` · `Webhook`
- الواجهة العامة: `Home` · `UserRound` · `UserPlus` · `LogIn` · `LogOut` · `Bell` · `Gift` · `LifeBuoy` · `MessageCircleQuestion` · `MessageSquare` · `Search` · `SearchX` · `Inbox` · `FileText` · `Download` · `Upload` · `Copy` · `Save` · `Pencil` · `Trash2` · `Plus` · `X` · `Check` · `Eye` · `EyeOff` · `Info` · `TriangleAlert` · `CircleCheck` · `CircleAlert` · `CircleX` · `Clock` · `LoaderCircle` · `RefreshCw` · `RotateCcw` · `ChevronLeft` · `ChevronRight` · `ChevronDown` · `Ellipsis` · `MoreHorizontal`
- التنقل والثيم: `Sun` · `Moon` · `Menu` · `House` (الرئيسية) · `ReceiptLong` (النشاط) · `PersonOutline` (الحساب) — وفي الويب: `Home` · `ReceiptText` · `UserRound`

> أي أيقونة أخرى من مكتبة `lucide-react` بنفس الإصدار مسموحة ما دامت خطية وبنفس الأسلوب؛ لا تُرسم أيقونات مخصّصة يدوياً بدل المكتبة.
