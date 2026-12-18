# الخطوات التالية لـ ROB BET

## نشر الموقع
1. ارفع المشروع إلى مستودع GitHub.
2. افتح Vercel واربط المستودع.
3. Framework Preset: Vite
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. انشر الموقع. الخطة المجانية مناسبة للبداية مع مراعاة حدود الاستخدام.

## تثبيت PWA
- Android: افتح رابط الموقع في Chrome ثم اختر Install app / Add to Home screen.
- iPhone: افتح الرابط في Safari ثم Share ثم Add to Home Screen.

## بناء APK
هذا المشروع مجهز لإضافة Capacitor:
1. `npm install`
2. `npm install @capacitor/core @capacitor/android`
3. `npm install -D @capacitor/cli`
4. `npx cap add android`
5. `npm run build`
6. `npx cap sync android`
7. افتح مجلد android في Android Studio وابنِ APK.

بناء APK عبر Capacitor يحتاج Android Studio وAndroid SDK؛ لا يمكن إخراج APK أصلي من iPhone وحده باستخدام مسار Android Studio المعتاد. يمكن استخدام بيئة بناء سحابية متوافقة لاحقًا.

## قاعدة البيانات والأمان
لم يتم ربط Supabase بعد. لا تضع مفاتيح سرية في الواجهة. استخدم فقط Project URL وanon/publishable key في الواجهة، واجعل صلاحيات الأدمن وسياسات RLS والتحقق من العمليات على الخادم.
