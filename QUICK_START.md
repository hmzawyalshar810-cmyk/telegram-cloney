# ⚡ Telegram Clone - Quick Start Guide

## 🎯 في 5 دقائق

### المتطلبات
- ✅ Node.js مثبت
- ✅ MongoDB يعمل
- ✅ متصفح ويب
- ✅ المشروع محمل

---

## 🚀 خطوات التشغيل السريعة

### Terminal 1 - Backend (المنفذ 5000)

```bash
cd telegram-clone/backend
cp .env.example .env
npm install
npm start
```

**التوقع:** 
```
✓ MongoDB connected successfully
Running on port: 5000
```

---

### Terminal 2 - Web (المنفذ 3000)

```bash
cd telegram-clone/web
cp .env.example .env
npm install
npm start
```

**التوقع:** سيفتح تلقائياً `http://localhost:3000`

---

### Terminal 3 - Mobile (اختياري)

```bash
cd telegram-clone/mobile
cp .env.example .env
npm install
npm run android
# أو: npm run ios
```

---

## ✅ أول اختبار

### 1️⃣ سجل حساب أول

- اذهب لـ `http://localhost:3000/register`
- أدخل:
  - Username: `admin`
  - Password: `admin123`
- اضغط Register

**النتيجة:** حساب Admin + Verified ✓

### 2️⃣ سجل حساب ثاني

- افتح في متصفح آخر
- اذهب لـ `http://localhost:3000/register`
- أدخل:
  - Username: `user1`
  - Password: `user123`
- اضغط Register

**النتيجة:** حساب عادي

### 3️⃣ اختبر الشات

1. **في متصفح الـ Admin:**
   - اختر `user1` من قائمة المستخدمين
   - اكتب: "مرحبا!"
   - اضغط Send

2. **في متصفح المستخدم الثاني:**
   - يجب أن ترى الرسالة فوراً
   - اكتب رد: "أهلا وسهلا!"
   - اضغط Send

3. **في متصفح الـ Admin:**
   - يجب أن تري رد المستخدم فوراً

**✓ الشات يعمل بـ Real-time!**

### 4️⃣ اختبر Admin Panel

1. **في متصفح الـ Admin:**
   - اضغط على زر "👑 Admin Panel"
   - يجب أن تري جدول بجميع المستخدمين

2. **جرب:**
   - اضغط "Verify" على `user1`
   - اضغط "Unverify"
   - اضغط "Delete" (لتجربة حذف مستخدم اختياري)

**✓ Admin Panel يعمل!**

---

## 📱 اختبار الموبايل (اختياري)

```bash
# في الـ Terminal الثالث
cd telegram-clone/mobile
npm run android
```

**يجب أن تري:**
- شاشة Login
- تسجيل جديد
- قائمة المحادثات
- نفس الرسائل من Web

---

## 🔄 الأوامر الأساسية

```bash
# Backend
cd backend && npm start          # تشغيل
cd backend && npm run dev        # مع hot reload

# Web
cd web && npm start              # تشغيل على 3000
cd web && npm run build          # build للإنتاج

# Mobile
cd mobile && npm run android     # تشغيل على Android
cd mobile && npm run ios         # تشغيل على iOS

# Database
mongod                           # تشغيل MongoDB
```

---

## 🐛 مشاكل شائعة

### ❌ MongoDB لا يعمل
```bash
# الحل: شغل MongoDB أولاً
mongod
```

### ❌ Port 5000 مستخدم
```bash
# الحل: غير المنفذ في backend/.env
PORT=5001
```

### ❌ لا يمكن الاتصال من الموبايل
```bash
# الحل: احصل على IP المحلي
ipconfig          # Windows
ifconfig          # Mac/Linux

# ثم حدث في mobile/.env
API_URL=http://192.168.1.100:5000/api
SOCKET_URL=http://192.168.1.100:5000
```

---

## 📝 الملفات المهمة

```
backend/
  └─ server.js            # الملف الرئيسي

web/
  └─ src/App.js          # الملف الرئيسي

mobile/
  └─ App.js              # الملف الرئيسي

.env files:
  └─ تحديد المتغيرات البيئية
```

---

## 🎓 الخطوة التالية

1. اقرأ `INSTALLATION.md` للتفاصيل
2. اقرأ `API_DOCUMENTATION.md` للـ API
3. اقرأ `ARCHITECTURE.md` للبنية
4. ابدأ بإضافة مميزات!

---

## 💡 نصائح مفيدة

- 🔄 استخدم ctrl+c لإيقاف الخوادم
- 📱 استخدم متصفحات مختلفة لاختبار 2 مستخدم
- 🔍 افتح DevTools (F12) لمراقبة Network
- 📊 استخدم MongoDB Atlas UI لرؤية البيانات
- 🚀 Deployment guide في `DEPLOYMENT.md`

---

## 🎉 تم!

أنت الآن جاهز لـ Telegram Clone! 

استمتع بـ Building! 🚀

```
✓ Backend يعمل
✓ Web يعمل
✓ Mobile يعمل
✓ Database يعمل
✓ Real-time messaging يعمل
✓ Admin Panel يعمل

🎊 الكل جاهز! 🎊
```
