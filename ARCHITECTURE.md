# Telegram Clone - البنية المعمارية

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                              │
├─────────────────────────────────────────────────────────────┤
│  Web (React)          │  Mobile (React Native)              │
│  ├─ Pages             │  ├─ Screens                         │
│  ├─ Components        │  ├─ Navigation                      │
│  └─ Utils             │  └─ Utils                           │
└────────────┬──────────────────────────┬─────────────────────┘
             │                          │
             │         HTTP/WebSocket   │
             │                          │
┌────────────┴──────────────────────────┴─────────────────────┐
│              API LAYER (Node.js + Express)                   │
├───────────────────────────────────────────────────────────────┤
│  Routes                                                       │
│  ├─ /api/auth        (Register, Login, Refresh)            │
│  ├─ /api/admin       (User Management)                      │
│  └─ /api/chat        (Messages, Conversations)              │
│                                                              │
│  Middleware                                                  │
│  ├─ Authentication    (JWT Verification)                    │
│  ├─ Authorization     (Role Check)                          │
│  └─ Validation        (Data Validation)                     │
│                                                              │
│  Socket.io            (Real-time Communication)              │
│  ├─ joinRoom          (Join Chat Room)                      │
│  ├─ sendMessage       (Send Message)                        │
│  ├─ typing            (Typing Indicator)                    │
│  └─ disconnect        (User Offline)                        │
└────────────┬──────────────────────────────────┬──────────────┘
             │                                  │
      HTTP/REST                          WebSocket
             │                                  │
┌────────────┴──────────────────────────────────┴──────────────┐
│           DATA LAYER (MongoDB)                               │
├───────────────────────────────────────────────────────────────┤
│  Collections                                                  │
│  ├─ users           (User Profiles & Authentication)         │
│  ├─ messages        (Chat Messages)                          │
│  └─ sessions        (User Sessions)                          │
└───────────────────────────────────────────────────────────────┘
```

---

## 📂 مسار البيانات

### تدفق التسجيل (Registration Flow)

```
1. المستخدم يدخل البيانات
   ↓
2. Frontend يرسل POST /api/auth/register
   ↓
3. Backend يتحقق من البيانات (Validation)
   ↓
4. Backend يتحقق من وجود المستخدم
   ↓
5. Backend يشفر كلمة المرور (bcrypt)
   ↓
6. Backend يخزن في MongoDB
   ↓
7. Backend ينشئ JWT Token
   ↓
8. Frontend يحفظ Token في LocalStorage
   ↓
9. المستخدم ينتقل للـ Chat Page
```

### تدفق الرسالة (Message Flow)

```
1. المستخدم يكتب رسالة
   ↓
2. Frontend يرسل via Socket.io
   ↓
3. Backend يستقبل الحدث 'sendMessage'
   ↓
4. Backend ينشئ Message Document
   ↓
5. Backend يحفظ في MongoDB
   ↓
6. Backend يبث الرسالة للـ Room
   ↓
7. جميع المتصلين بالـ Room يستقبلون
   ↓
8. Frontend يعرض الرسالة فوراً
```

---

## 🔐 نظام الأمان

### JWT Authentication Flow

```
1. Login
   ├─ Username + Password
   ├─ Backend ينشئ Access Token (7 أيام)
   └─ Backend ينشئ Refresh Token (30 يوم)

2. كل Request
   ├─ Frontend يضيف Token في Header
   ├─ Backend يتحقق من التوقيع
   └─ Backend يتحقق من الانتهاء الزمني

3. انتهاء Token
   ├─ Frontend يرسل Refresh Token
   ├─ Backend ينشئ Access Token جديد
   └─ Frontend يحاول الـ Request مرة أخرى

4. Token غير صحيح
   ├─ Backend يرفع 401 Unauthorized
   ├─ Frontend يحذف Token
   └─ Frontend يعيد المستخدم لـ Login
```

### Role-Based Access Control (RBAC)

```
User
├─ Can view their profile
├─ Can send messages
├─ Can view chats
└─ Can not manage users

Admin
├─ Can do everything User can
├─ Can view all users
├─ Can verify/unverify users
├─ Can change roles
└─ Can delete users
```

---

## 💾 نموذج البيانات (Data Models)

### User Schema

```javascript
{
  _id: ObjectId,
  username: String,           // فريد
  passwordHash: String,       // مشفر بـ bcrypt
  role: 'user' | 'admin',    // الدور الافتراضي: user
  verified: Boolean,          // افتراضي: false (admin: true)
  createdAt: Date,            // تاريخ الإنشاء
  updatedAt: Date             // آخر تحديث
}
```

### Message Schema

```javascript
{
  _id: ObjectId,
  senderId: ObjectId,         // مرجع User
  senderUsername: String,     // النسخة المخبأة من الـ username
  receiverId: ObjectId,       // مرجع User (null للـ group)
  roomId: String,             // معرف الغرفة
  messageType: 'private'|'general', // نوع الرسالة
  content: String,            // محتوى الرسالة
  createdAt: Date,            // وقت الإرسال
  updatedAt: Date
}
```

---

## 🔄 Real-time Communication

### Socket.io Event Flow

```
CLIENT SIDE                    SERVER SIDE
     │                              │
     │──── connect ────────────────>│
     │                              │
     │──── join ────────────────────│
     │     {userId, username}       │
     │                         [Save user]
     │<─ onlineUsers ─────────────│
     │     [list of users]          │
     │                              │
     │──── joinRoom ────────────────│
     │     {roomId}            [Join room]
     │                              │
     │──── sendMessage ───────────>│
     │     {roomId, content}   [Save in DB]
     │                          [Broadcast]
     │<─ receiveMessage ────────────│
     │     {message data}           │
     │                              │
     │<─ receiveMessage ────────────│
     │     {from other user}        │
     │                              │
     │──── disconnect ────────────>│
     │                        [Remove user]
     │<─ onlineUsers ─────────────│
     │     [updated list]          │
```

---

## 🌐 API Layers

### Layer 1: HTTP REST API

```
Request Flow:
Client ──→ Router ──→ Controller ──→ Model ──→ DB
           ↑                          ↑
           └── Middleware ───────────┘
              (Auth, Validation)

Response Flow:
Client ←─ Router ←─ Controller ←─ Model ←─ DB
           ↑
           └── Middleware
              (Error Handling)
```

### Layer 2: WebSocket (Socket.io)

```
Connection:
Client connects to server
     ↓
Server creates socket instance
     ↓
Server emits 'onlineUsers'
     ↓
Client receives list

Event Handling:
Client emits event
     ↓
Server receives and processes
     ↓
Server broadcasts to room
     ↓
Clients receive event
```

---

## 📊 Database Indexes

### User Collection
```javascript
// فريد على username
db.users.createIndex({ username: 1 }, { unique: true })

// سريع للبحث بالـ role
db.users.createIndex({ role: 1 })

// سريع للبحث بـ verified
db.users.createIndex({ verified: 1 })
```

### Message Collection
```javascript
// للبحث بـ room والوقت
db.messages.createIndex({ roomId: 1, createdAt: -1 })

// للبحث المرسل والمستقبل
db.messages.createIndex({ senderId: 1, receiverId: 1 })

// لحذف الرسائل القديمة (اختياري)
db.messages.createIndex({ createdAt: 1 }, { expireAfterSeconds: 2592000 })
```

---

## 🚀 Performance Optimization

### Frontend
- ✅ Lazy Loading للـ Components
- ✅ Code Splitting
- ✅ Image Compression
- ✅ Caching

### Backend
- ✅ Database Indexing
- ✅ Query Optimization
- ✅ Caching (Redis - optional)
- ✅ Pagination

### Network
- ✅ Compression (gzip)
- ✅ CDN للـ Static Files
- ✅ WebSocket للـ Real-time

---

## 🧪 Testing Strategy

### Unit Tests
```bash
# Backend
npm test

# Frontend
npm test
```

### Integration Tests
```bash
# اختبار API مع DB
# اختبار Socket.io Events
```

### E2E Tests
```bash
# اختبار المسار كاملاً
# من Frontend إلى Backend
```

---

## 📈 Scalability Considerations

### Current Architecture (Single Server)
- ✅ للـ Development
- ✅ للـ Small Teams (100-1000 users)

### Future: Microservices
```
├── Auth Service (Port 5001)
├── Chat Service (Port 5002)
├── Admin Service (Port 5003)
├── Notification Service (Port 5004)
└── Load Balancer (Nginx)
```

### Future: Load Balancing
```
Nginx
├─ Server 1 (5000)
├─ Server 2 (5000)
└─ Server 3 (5000)
    ↓
    Message Queue (RabbitMQ)
    ↓
    Database Cluster (MongoDB Replica Set)
```

---

## 🔧 Monitoring و Debugging

### Backend Logging
```javascript
// استخدم morgan أو winston
import morgan from 'morgan';
app.use(morgan('combined'));
```

### Frontend Logging
```javascript
// استخدم Sentry
import * as Sentry from "@sentry/react";
```

### Socket.io Debugging
```javascript
// استخدم socket.io-client debugger
localStorage.debug = 'socket.io-client:*';
```

---

## 📚 مراجع معمارية

- [Microservices Architecture](https://martinfowler.com/articles/microservices.html)
- [MongoDB Design Patterns](https://www.mongodb.com/blog/post/building-scalable-applications-with-mongodb)
- [Socket.io Best Practices](https://socket.io/docs/v4/best-practices/)
- [JWT Security](https://tools.ietf.org/html/rfc7519)

---

استمتع بـ Architecture of Telegram Clone! 🏗️
