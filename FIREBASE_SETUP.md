# إعداد BloTrade24 على Firebase

## تفعيل خدمات المشروع

من Firebase Console للمشروع `blotrade24`:

1. في **Authentication → Sign-in method** فعّل **Email/Password**.
2. أنشئ قاعدة بيانات من **Firestore Database**.
3. أنشئ bucket من **Storage**.
4. بعد النشر، أضف `blotrade24.web.app` و`blotrade24.firebaseapp.com` إلى **Authentication → Settings → Authorized domains** إذا لم تتم إضافتهما تلقائياً. أضف نطاق المعاينة المؤقت فقط إذا احتجت تسجيل الدخول منه.

## النشر على GitHub Pages

في المستودع `bynBuild-BloTrade242`، فعّل **Settings → Pages → Build and deployment → Source: GitHub Actions**. سير العمل سيبني الموقع وينشره عند كل تحديث لفرع `main`. الرابط المتوقع هو `https://akremalamreny-dev.github.io/bynBuild-BloTrade242/`. لا يمكن جعل رابط GitHub Pages هو رابط المعاينة المؤقت القديم.

ملف `firebase-config.js` يحتوي إعدادات الويب العامة. وجود هذه القيم في المتصفح لا يفعّل الخدمات تلقائياً ولا يمنح صلاحيات المدير.

## تفعيل خدمات Firebase يدوياً

من Firebase Console للمشروع `blotrade24`:

1. افتح **Authentication → Get started → Sign-in method** وفعّل **Email/Password**.
2. افتح **Firestore Database → Create database** وأنشئ قاعدة البيانات.
3. افتح **Storage → Get started** وأنشئ bucket.
4. انشر محتويات `firestore.rules` و`storage.rules` من تبويبي Rules في وحدة التحكم، ثم اضغط Publish.

## تعيين حساب المدير

1. افتح GitHub Pages وأنشئ حساباً بالبريد الذي تملكه.
2. من **حسابي** انسخ `UID` الظاهر بعد الدخول.
3. في **Firestore → Data** أنشئ مجموعة `admins` ثم مستنداً معرّفه UID نفسه. لا يلزم إضافة حقول.
4. سجّل الخروج ثم الدخول مجدداً. لا تنشئ مستند المدير للمستخدمين الآخرين.

قواعد الوصول موجودة في `firestore.rules` و`storage.rules`. إعدادات الويب عامة بطبيعتها؛ الأمان يعتمد على قواعد Firebase لا على إخفاء مفتاح الويب. بيانات المعاينة القديمة في `localStorage` لا تنتقل تلقائياً إلى Firestore. لا تشارك كلمة مرور Google أو مفاتيح Service Account.
