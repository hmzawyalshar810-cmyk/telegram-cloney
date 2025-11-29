# Telegram Clone - دليل التثبيت المفصل

## المرحلة 1: التحضيرات الأولية

### الخطوة 1: التحقق من المتطلبات

تأكد من تثبيت:

1. **Node.js و npm**
```bash
node --version  # يجب أن يكون v14 أو أحدث
npm --version   # يجب أن يكون v6 أو أحدث
```

2. **MongoDB**
```bash
# اختبر الاتصال
mongosh
# أو
mongo
```

### الخطوة 2: هيكلة المشروع

```
تأكد من وجود المجلدات التالية:
telegram-clone/
├── backend/
├── web/
└── mobile/
```

---

## المرحلة 2: تثبيت Backend

### 1. انتقل إلى مجلد Backend
```bash
cd telegram-clone/backend
```

### 2. أنشئ ملف .env
```bash
# انسخ المثال
cp .env.example .env
```

### 3. حرر ملف .env حسب احتياجك
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/telegram-clone
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
REFRESH_TOKEN_SECRET=your-refresh-token-secret-change-this
REFRESH_TOKEN_EXPIRE=30d
NODE_ENV=development
```

### 4. تثبيت المكتبات
```bash
npm install
```

### 5. تشغيل الخادم
```bash
# للتطوير (مع hot reload)
npm run dev

# أو للإنتاج
npm start
```

**سيظهر:**
```
╔════════════════════════════════════════╗
║  Telegram Clone Backend Server         ║
║  Running on port: 5000                 ║
║  Environment: development              ║
╚════════════════════════════════════════╝
```

---

## المرحلة 3: تثبيت Web Frontend

### 1. انتقل إلى مجلد Web (في Terminal جديد)
```bash
cd telegram-clone/web
```

### 2. أنشئ ملف .env
```bash
cp .env.example .env
```

### 3. تحقق من الإعدادات في .env
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 4. تثبيت المكتبات
```bash
npm install
```

### 5. تشغيل التطبيق
```bash
npm start
```

**سيفتح تلقائياً:**
```
http://localhost:3000
```

---

## المرحلة 4: تثبيت Mobile App (اختياري)

### للـ Android:

#### 1. المتطلبات الإضافية:
```bash
# جافا JDK
# Android SDK
# Android Emulator
```

#### 2. انتقل إلى مجلد Mobile
```bash
cd telegram-clone/mobile
```

#### 3. أنشئ ملف .env
```bash
cp .env.example .env
```

#### 4. تحقق من الإعدادات
```
API_URL=http://10.0.2.3:5000/api
SOCKET_URL=http://10.0.2.3:5000
```

#### 5. تثبيت المكتبات
```bash
npm install
cd android
./gradlew clean
cd ..
```

#### 6. تشغيل على المحاكي
```bash
npm run android
```

### للـ iOS (Mac فقط):

```bash
cd telegram-clone/mobile

# تثبيت Pod
cd ios
pod install
cd ..

# تشغيل
npm run ios
```

---

## المرحلة 5: الاختبار الأول

### 1. تسجيل حساب جديد
- افتح Web على `http://localhost:3000/register`
- أدخل:
  - Username: `admin`
  - Password: أي كلمة مرور (6 أحرف على الأقل)

**النتيجة:** الحساب الأول يصبح Admin + موثق ✓

### 2. تسجيل حساب ثاني
- افتح في متصفح آخر أو متجر الخصوصية
- سجل حساباً جديداً:
  - Username: `user1`
  - Password: أي كلمة مرور

**النتيجة:** حساب عادي (غير موثق)

### 3. اختبر الشات
1. ادخل بـ `admin`
2. اختر `user1` من قائمة المستخدمين
3. أرسل رسالة
4. ادخل بـ `user1` وأرسل رسالة رد
5. يجب أن تظهر الرسالة فوراً (Real-time)

### 4. اختبر Admin Panel
1. ادخل بـ `admin`
2. اضغط على 👑 Admin Panel
3. جرب:
   - Verify user1
   - Change role
   - Delete user

---

## 🔧 استكشاف الأخطاء الشائعة

### خطأ: MongoDB connection failed
```
✗ MongoDB connection failed: connect ECONNREFUSED 127.0.0.1:27017
```

**الحل:**
```bash
# تأكد من تشغيل MongoDB
mongod

# أو على Windows
# اضغط على "Start MongoDB Community Server"
```

### خطأ: Port 5000 already in use
```
Error: listen EADDRINUSE :::5000
```

**الحل:**
```bash
# غير المنفذ في .env
PORT=5001

# أو أوقف البرنامج الذي يستخدم 5000
# على Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### خطأ: Cannot find module
```
Error: Cannot find module 'express'
```

**الحل:**
```bash
# تأكد من تثبيت المكتبات
npm install

# إذا استمرت المشكلة
rm -rf node_modules package-lock.json
npm install
```

### خطأ: CORS error في Web

**الحل:** تأكد من أن Backend يعمل على نفس الـ Port والـ URL

---

## 📱 ربط الموبايل بـ Backend

### للـ Localhost:

**Windows/Mac/Linux:**
```
احصل على IP محليتك:
- Windows: ipconfig
- Mac/Linux: ifconfig

بحث عن IPv4 Address (مثل: 192.168.1.100)

غير في mobile/.env:
API_URL=http://192.168.1.100:5000/api
SOCKET_URL=http://192.168.1.100:5000
```

### للـ Android Emulator:

```
استخدم الـ IP الخاص:
API_URL=http://10.0.2.3:5000/api
SOCKET_URL=http://10.0.2.3:5000
```

### للـ Production (Server حقيقي):

```
في mobile/.env:
API_URL=https://your-domain.com/api
SOCKET_URL=https://your-domain.com
```

---

## ✅ قائمة التحقق النهائية

- [ ] MongoDB يعمل
- [ ] Backend يعمل على Port 5000
- [ ] Web يعمل على Port 3000
- [ ] يمكنك التسجيل بنجاح
- [ ] الرسائل تظهر فوراً (Real-time)
- [ ] Admin Panel يعمل
- [ ] Verification يعمل

---

## 🚀 الخطوات التالية

بعد التثبيت الناجح:

1. **اقرأ API Documentation** في `SETUP.md`
2. **اقرأ Architecture** في `ARCHITECTURE.md`
3. **اقرأ Deployment Guide** في `DEPLOYMENT.md`
4. **ابدأ التطوير** بإضافة مميزات جديدة

---

استمتع بـ Telegram Clone! 🎉
