# Telegram Clone - Full Stack Application

مشروع كامل شامل يشبه Telegram تماماً مع Web و Mobile نسخة.

## 🎯 المميزات

### Backend
- ✅ نظام مستخدمين كامل (Register/Login/JWT)
- ✅ توثيق حسابات (Verification)
- ✅ لوحة تحكم Admin
- ✅ نظام محادثات real-time بـ Socket.io
- ✅ محادثات عامة وخاصة
- ✅ حفظ الرسائل في MongoDB
- ✅ Refresh Token
- ✅ Middleware للصلاحيات

### Web Frontend (React)
- ✅ صفحات تسجيل/دخول
- ✅ واجهة شات مشابهة لـ Telegram
- ✅ قائمة المستخدمين
- ✅ صفحة الملف الشخصي
- ✅ لوحة تحكم Admin
- ✅ Real-time messaging
- ✅ Typing indicators

### Mobile App (React Native)
- ✅ كامل التطبيق على الموبايل
- ✅ نفس المميزات كالـ Web
- ✅ دعم Android و iOS
- ✅ Bottom Tab Navigation

---

## 📁 هيكل المشروع

```
telegram-clone/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── admin.js
│   │   └── chat.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   ├── server.js
│   ├── socket.js
│   ├── package.json
│   └── .env.example
│
├── web/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── AuthPages.js
│   │   │   ├── ChatPage.js
│   │   │   ├── AdminPanel.js
│   │   │   └── ProfilePage.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── .env.example
│
└── mobile/
    ├── src/
    │   ├── screens/
    │   │   ├── AuthScreens.js
    │   │   ├── ChatScreens.js
    │   │   └── OtherScreens.js
    │   └── utils/
    │       ├── api.js
    │       └── socket.js
    ├── App.js
    ├── index.js
    ├── app.json
    ├── package.json
    └── .env.example
```

---

## 🚀 تعليمات التشغيل

### المتطلبات
- Node.js (v14 أو أحدث)
- MongoDB (يعمل محلياً)
- npm أو yarn

### 1. تشغيل Backend

```bash
# انتقل إلى مجلد Backend
cd telegram-clone/backend

# انسخ ملف .env
cp .env.example .env

# تثبيت المكتبات
npm install

# تشغيل الخادم
npm start

# أو للتطوير مع hot reload
npm run dev
```

**الخادم سيعمل على:** `http://localhost:5000`

### 2. تشغيل Web Frontend

```bash
# انتقل إلى مجلد Web
cd telegram-clone/web

# انسخ ملف .env
cp .env.example .env

# تثبيت المكتبات
npm install

# تشغيل التطبيق
npm start
```

**التطبيق سيعمل على:** `http://localhost:3000`

### 3. تشغيل Mobile App

#### Android:
```bash
# انتقل إلى مجلد Mobile
cd telegram-clone/mobile

# انسخ ملف .env
cp .env.example .env

# تثبيت المكتبات
npm install

# تشغيل المحاكي أو الجهاز
npm run android
```

#### iOS:
```bash
# من داخل مجلد Mobile
npm run ios
```

---

## 📝 الحسابات الافتراضية

عند التسجيل الأول:
- **الحساب الأول يصبح Admin تلقائياً**
- **يتم التحقق من الحساب الأول تلقائياً** ✓

### مثال على التسجيل:
1. سجل بـ username و password
2. الحساب الأول = Admin + Verified ✓
3. باقي الحسابات = User (غير موثقة افتراضياً)

---

## 🔑 API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh-token
```

### Admin
```
GET /api/admin/users - جلب كل المستخدمين
PUT /api/admin/verify/:userId - توثيق مستخدم
PUT /api/admin/unverify/:userId - إلغاء توثيق
DELETE /api/admin/delete/:userId - حذف مستخدم
PUT /api/admin/role/:userId - تغيير الدور
```

### Chat
```
GET /api/chat/history/:roomId - جلب الرسائل
GET /api/chat/conversations - جلب المحادثات
```

### Socket Events
```
// إرسال الأحداث:
socket.emit('join', { userId, username })
socket.emit('joinRoom', { roomId })
socket.emit('sendMessage', { roomId, content, receiverId })
socket.emit('typing', { roomId })
socket.emit('stopTyping', { roomId })

// استقبال الأحداث:
socket.on('receiveMessage', (message) => {})
socket.on('onlineUsers', (users) => {})
socket.on('userTyping', (data) => {})
socket.on('userStoppedTyping', (data) => {})
```

---

## 🔗 الربط بين الأجزاء

### Web & Mobile مع Backend:
في ملف `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

**ملاحظة:** إذا كنت تستخدم آيفون على الشبكة المحلية:
```
REACT_APP_API_URL=http://192.168.1.100:5000/api
REACT_APP_SOCKET_URL=http://192.168.1.100:5000
```

**ملاحظة:** لـ Android Emulator استخدم:
```
API_URL=http://10.0.2.3:5000/api
SOCKET_URL=http://10.0.2.3:5000
```

---

## 💾 Database Setup

تأكد من أن MongoDB يعمل:

```bash
# على Windows (إذا كان مثبتاً)
mongod

# أو استخدم MongoDB Atlas (السحابة)
# وغير الـ connection string في .env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/telegram-clone
```

---

## 🛠️ Build & Deployment

### Web Build:
```bash
cd telegram-clone/web
npm run build
# الملفات في build/
```

### Backend Build:
```bash
# الـ Node.js لا يحتاج build
# فقط شغل: npm start
```

### Mobile Build:

#### Android APK:
```bash
cd telegram-clone/mobile
npm run android -- --variant=release
```

#### iOS Build:
```bash
cd telegram-clone/mobile
npm run ios -- --configuration Release
```

---

## 🔒 أمان الإنتاج (Production)

قبل الـ Deploy:

1. **Backend (`backend/.env`):**
```
NODE_ENV=production
JWT_SECRET=your-strong-secret-key
REFRESH_TOKEN_SECRET=your-strong-refresh-key
MONGODB_URI=mongodb+srv://...
```

2. **Web (`web/.env`):**
```
REACT_APP_API_URL=https://your-backend-domain.com/api
REACT_APP_SOCKET_URL=https://your-backend-domain.com
```

3. **Mobile (`mobile/.env`):**
```
API_URL=https://your-backend-domain.com/api
SOCKET_URL=https://your-backend-domain.com
```

---

## ⚡ تشغيل سريع (Quick Start)

```bash
# Terminal 1 - Backend
cd telegram-clone/backend
cp .env.example .env
npm install
npm start

# Terminal 2 - Web
cd telegram-clone/web
cp .env.example .env
npm install
npm start

# Terminal 3 - Mobile (Optional)
cd telegram-clone/mobile
cp .env.example .env
npm install
npm run android
# أو: npm run ios
```

---

## 🐛 استكشاف الأخطاء

### المشكلة: لا يمكن الاتصال بـ MongoDB
**الحل:** تأكد من أن MongoDB يعمل:
```bash
mongod
```

### المشكلة: لا يمكن الاتصال بـ Backend من الموبايل
**الحل:** تأكد من عنوان IP الخادم:
- استخدم `ipconfig` على Windows
- استخدم `ifconfig` على Mac/Linux
- غير الـ IP في `.env`

### المشكلة: الرسائل لا تظهر
**الحل:** تأكد من أن Socket.io يعمل بشكل صحيح:
- افتح Developer Tools في المتصفح
- تحقق من Network tab
- تأكد من اتصال WebSocket

---

## 📚 مراجع إضافية

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Socket.io Documentation](https://socket.io/)
- [MongoDB Documentation](https://docs.mongodb.com/)

---

## 📄 الترخيص

هذا المشروع مفتوح المصدر ويمكن استخدامه بحرية.

---

## 👨‍💻 المساهمة

تم بناء هذا المشروع بواسطة فريق التطوير.

استمتع بـ Telegram Clone! 🚀
