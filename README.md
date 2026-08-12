# Cart & Checkout Microfrontend

جزء **Cart & Checkout** من مشروع Microfrontend E-commerce (Car Parts & Accessories Marketplace).
مبني بـ **Lit** (lit.dev)، ويُصدَّر كعنصر ويب واحد `<checkout-app>` يستطيع الـ Shell تحميله عبر رابط (URL).

## المحتوى

- **Cart** — عرض السلة، تعديل الكمية، حذف عنصر، حساب المجموع.
- **Shipping / Address step** — نموذج عنوان الشحن مع تحقق (validation).
- **Payment (mocked)** — نموذج دفع وهمي (لا يتصل بأي بوابة دفع حقيقية) مع حالة تحميل ومحاكاة تأخير شبكة.
- **Order confirmation** — بطاقة تأكيد الطلب (تصميم على شكل تذكرة/بطاقة متجر).

## هيكل المشروع

```
cart-checkout-mfe/
├── src/
│   ├── components/
│   │   ├── checkout-app.js       ← العنصر الجذري الذي يحمّله الـ Shell
│   │   ├── cart-view.js
│   │   ├── shipping-step.js
│   │   ├── payment-step.js
│   │   ├── order-confirmation.js
│   │   └── step-indicator.js
│   ├── state/cart-store.js       ← حالة السلة (مشتركة/قابلة للاستبدال ببكند حقيقي)
│   ├── styles/tokens.js          ← نظام التصميم (ألوان/خطوط/مسافات) بصيغة CSS خاصة بـ Lit
│   ├── utils/validators.js
│   ├── utils/mock-api.js
│   └── index.js                  ← نقطة الدخول (تسجّل العناصر المخصصة)
├── tests/                        ← اختبارات Vitest
├── index.html                    ← صفحة Shell تجريبية محلية
├── vite.config.js                ← إعداد التطوير المحلي وبناء الـ demo
├── vite.lib.config.js            ← إعداد بناء حزمة الـ microfrontend (checkout-mfe.js)
└── vitest.config.js
```

---

## 1) التشغيل والاختبار على VS Code (خطوة بخطوة)

### المتطلبات
- Node.js نسخة 18 أو أحدث (تحقق: `node -v`)
- افتح مجلد المشروع `cart-checkout-mfe` في VS Code (`File > Open Folder...`)
- افتح Terminal داخل VS Code: `` Ctrl + ` `` (أو من القائمة Terminal > New Terminal)

### الأوامر (بالترتيب)

```bash
# 1. تثبيت الحزم
npm install

# 2. تشغيل السيرفر المحلي للتطوير (يفتح المتصفح تلقائياً على localhost:5173)
npm run dev

# 3. تشغيل الاختبارات مرة واحدة
npm test

# 4. تشغيل الاختبارات في وضع المراقبة (يعيد التشغيل تلقائياً عند أي تعديل) — مفيد أثناء التطوير
npm run test:watch

# 5. (اختياري) تقرير تغطية الاختبارات (coverage)
npm run test:coverage
```

بعد `npm run dev` افتح المتصفح على:
```
http://localhost:5173
```
سترى صفحة الـ Shell التجريبية وهي تحمّل `<checkout-app>` وتمر بالمراحل الأربع: Cart → Shipping → Payment → Confirmation.

> ملاحظة: بيانات السلة الافتراضية (منتجين تجريبيين) تُخزَّن في `localStorage` باسم `mfe.cart.v1`. لإعادة الضبط، افتح Console في المتصفح واكتب:
> `localStorage.removeItem('mfe.cart.v1')` ثم أعد تحميل الصفحة.

### إضافات مفيدة في VS Code (اختياري)
- إضافة **ESLint** أو **Lit Plugin** (`bierner.lit-html`) لتلوين وتنسيق قوالب `html\`...\`` داخل ملفات JS.
- إضافة **Vitest** الرسمية (`vitest.explorer`) لتشغيل/تصحيح الاختبارات مباشرة من الشريط الجانبي بدل الطرفية.

---

## 2) الاختبارات — ماذا تُغطّي؟

تستخدم الاختبارات **Vitest** مع بيئة **happy-dom** (محاكاة DOM سريعة تدعم Web Components و Shadow DOM بدون الحاجة لمتصفح حقيقي).

| ملف الاختبار | يغطّي |
|---|---|
| `tests/validators.test.js` | التحقق من صحة البريد، رقم البطاقة، تاريخ الانتهاء، CVV، ونماذج الشحن/الدفع الكاملة |
| `tests/cart-store.test.js` | إضافة/تعديل/حذف عناصر السلة، حساب المجموع، الاشتراك بالتغييرات |
| `tests/cart-view.test.js` | عرض عناصر السلة، تعديل الكمية من الواجهة، الانتقال لمرحلة الشحن |
| `tests/shipping-step.test.js` | منع الإرسال عند وجود أخطاء، نجاح الإرسال ببيانات صحيحة، الرجوع للسلة |
| `tests/payment-step.test.js` | التحقق من نموذج الدفع، محاكاة عملية دفع ناجحة (async) |
| `tests/checkout-app.test.js` | تدفّق كامل: Cart → Shipping → Payment → Confirmation + حدث `order-placed` |

كل الاختبارات (26 اختبار) تعمل بنجاح عبر: `npm test`

---

## 3) كيف يستهلك الـ Shell هذا الـ Microfrontend عبر URL؟

هذا الريبو يُبنى كحزمة JS واحدة (`dist/checkout-mfe.js`) تسجّل عنصر `<checkout-app>` تلقائياً عند تحميلها. الـ Shell (وأي فِرَق أخرى في المشروع: Product Listing, Search, ...) لا يحتاج معرفة Lit إطلاقاً — فقط يحمّل الرابط ويستخدم الوسم.

### أ) بناء حزمة الإنتاج

```bash
npm run build:mfe
```
سينتج ملف: `dist/checkout-mfe.js`

### ب) رفعه على أي مضيف ثابت (CDN / S3 / Netlify / GitHub Pages...) ثم استهلاكه من الـ Shell

```html
<!-- داخل صفحة الـ Shell -->
<script type="module" src="https://cart-checkout.example.com/checkout-mfe.js"></script>

<checkout-app base-url="/api"></checkout-app>
```

### الأحداث (Events) التي يُصدرها العنصر للـ Shell

| الحدث | يُطلق عند | التفاصيل (`event.detail`) |
|---|---|---|
| `order-placed` | إتمام الطلب بنجاح | `{ orderId, items, total, transactionId }` |

هذا يسمح للـ Shell (أو ميكروفرونتند آخر مثل "طلباتي" أو التحليلات) بالاستماع للحدث دون أي اقتران مباشر بكود هذا الريبو:

```js
document.querySelector('checkout-app')
  .addEventListener('order-placed', (e) => console.log(e.detail));
```

---

## 4) استبدال البيانات الوهمية ببكند حقيقي لاحقاً

- `src/state/cart-store.js` → استبدل القراءة/الكتابة من `localStorage` بطلبات إلى Cart API الحقيقي للمنصة.
- `src/utils/mock-api.js` → استبدل `mockChargePayment` بطلب `fetch` فعلي لبوابة الدفع.

كلا الملفين معزولان تماماً عن مكوّنات الواجهة (Components)، لذلك التبديل لا يتطلب أي تعديل على `cart-view.js` أو `payment-step.js` أو غيرهما.
