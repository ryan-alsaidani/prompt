# SMART SCHOOL PRO — Android APK

هذا المستودع يحوّل صفحة HTML المرفقة إلى تطبيق Android باستخدام Capacitor.

## طريقة الاستخدام

1. فك ضغط هذا الملف داخل مجلد المشروع `prompt`.
2. ارفع محتويات المجلد إلى المستودع `ryan-alsaidani/prompt` على الفرع `main`.
   يجب أن يكون مجلد `.github` ظاهراً ومرفوعاً أيضاً.
3. بمجرد وصول commit إلى `main` سيبدأ GitHub Actions البناء تلقائياً.
4. افتح تبويب **Actions** ثم افتح تشغيل **Build Android APK**.
5. بعد نجاح البناء، نزّل ملف **SMART-SCHOOL-PRO-APK** من قسم Artifacts.
6. داخل الملف المضغوط ستجد `app-debug.apk`.

يمكن أيضاً تشغيل البناء يدوياً من Actions عبر **Run workflow**.

## ملاحظات

- ملف الصفحة الأصلي موجود في `www/index.html`.
- لا ترفع مجلد `android` أو `node_modules`؛ ينشئهما سير العمل أثناء البناء.
- هذا سير عمل Debug APK للتجربة والتثبيت المباشر، وليس APK موقّعاً للنشر في Google Play.
- لا يحتاج المشروع إلى API keys أو أسرار GitHub.
