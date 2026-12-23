# إعداد BloTrade24 على Firebase

## تفعيل خدمات المشروع

من Firebase Console للمشروع `blotrade24`:

1. في **Authentication → Sign-in method** فعّل **Email/Password**.
2. أنشئ قاعدة بيانات من **Firestore Database**.
3. أنشئ bucket من **Storage**.
4. بعد النشر، أضف `blotrade24.web.app` و`blotrade24.firebaseapp.com` إلى **Authentication → Settings → Authorized domains** إذا لم تتم إضافتهما تلقائياً. أضف نطاق المعاينة المؤقت فقط إذا احتجت تسجيل الدخول منه.

ملف `firebase-config.js` يحتوي إعدادات الويب العامة. وجود هذه القيم في المتصفح لا يفعّل الخدمات تلقائياً ولا يمنح صلاحيات المدير.

## تفعيل خدمات Firebase يدوياً

من Firebase Console للمشروع `blotrade24`:

1. افتح **Authentication → Get started → Sign-in method** وفعّل **Email/Password**.
2. افتح **Firestore Database → Create database** وأنشئ قاعدة البيانات.
3. افتح **Storage → Get started** وأنشئ bucket.
4. انشر محتويات `firestore.rules` و`storage.rules` من تبويبي Rules في وحدة التحكم، ثم اضغط Publish.

## صلاحية حساب المدير

سجّل الدخول إلى الموقع بالحساب `admin@blotrade24.com` بعد التحقق من عنوان البريد الإلكتروني. سيُمنح الحساب صلاحية المدير تلقائياً دون إنشاء مستند UID في Firestore. عند إنشاء الحساب من الموقع، تُرسل رسالة تحقق تلقائياً؛ ويمكن إعادة إرسالها من صفحة **حسابي**. بعد الضغط على رابط التحقق، حدّث الصفحة لتفعيل الصلاحية.

## النشر التلقائي إلى Firebase Hosting

ملف `.github/workflows/deploy-firebase.yml` يبني الموقع وينشره مع قواعد Firestore وStorage عند كل تحديث لفرع `main`. يتطلب ذلك GitHub Secret باسم `FIREBASE_SERVICE_ACCOUNT_BLOTRADE24`:

1. في Google Cloud Console، اختر المشروع `blotrade24` وافتح **IAM & Admin → Service Accounts**.
2. أنشئ حساب خدمة مخصصاً للنشر، ثم امنحه الأدوار **Firebase Hosting Admin** و**Firebase Rules Admin** و**Service Usage Consumer**.
3. افتح حساب الخدمة، ثم **Keys → Add key → Create new key → JSON**. نزّل الملف واحتفظ به بشكل آمن؛ لا ترفعه إلى GitHub ولا ترسله في المحادثات.
4. في GitHub افتح المستودع ثم **Settings → Secrets and variables → Actions → New repository secret**.
5. سمِّ السر `FIREBASE_SERVICE_ACCOUNT_BLOTRADE24`، والصق محتوى ملف JSON كاملاً في **Secret**، ثم اضغط **Add secret**.
6. بعد إضافة السر، ادمج التغيير إلى `main`. راقب نتيجة النشر في تبويب **Actions**. يمكن أيضاً تشغيله يدوياً من **Actions → Deploy to Firebase → Run workflow**.

قواعد الوصول موجودة في `firestore.rules` و`storage.rules`. إعدادات الويب عامة بطبيعتها؛ الأمان يعتمد على قواعد Firebase لا على إخفاء مفتاح الويب. بيانات المعاينة القديمة في `localStorage` لا تنتقل تلقائياً إلى Firestore. لا تشارك كلمة مرور Google أو مفاتيح Service Account.
