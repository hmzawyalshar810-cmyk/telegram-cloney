# 📱 Telegram Clone - Full Stack Application

مشروع كامل وشامل يشبه Telegram تماماً مع Backend، Web Frontend، و Mobile App.

[![Node.js](https://img.shields.io/badge/Node.js-v14+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green.svg)](https://www.mongodb.com/)
[![Socket.io](https://img.shields.io/badge/Socket.io-4.6-black.svg)](https://socket.io/)

---

## 📚 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

---

## ✨ Features

### 🎯 Core Features
- ✅ User Authentication (Register, Login, JWT)
- ✅ Role-Based Access Control (User, Admin)
- ✅ Real-time Messaging with Socket.io
- ✅ Private & Group Chats
- ✅ User Verification System
- ✅ Admin Panel with User Management
- ✅ Typing Indicators
- ✅ Online Status
- ✅ Message History

### 🌐 Platforms
- ✅ Web (React) - Desktop & Tablet
- ✅ Mobile (React Native) - Android & iOS
- ✅ Backend (Node.js + Express)

### 🔒 Security Features
- ✅ Password Hashing (bcrypt)
- ✅ JWT Authentication
- ✅ Refresh Token
- ✅ CORS Protection
- ✅ Input Validation
- ✅ Authorization Middleware

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Real-time:** Socket.io
- **Authentication:** JWT
- **Password:** bcryptjs
- **Validation:** express-validator

### Web Frontend
- **Framework:** React 18.2
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Real-time:** Socket.io Client
- **Styling:** CSS3

### Mobile App
- **Framework:** React Native 0.71
- **Navigation:** React Navigation
- **Storage:** AsyncStorage
- **HTTP Client:** Axios
- **Real-time:** Socket.io Client

---

## 📁 Project Structure

```
telegram-clone/
│
├── 📁 backend/                    # Node.js + Express
│   ├── models/
│   │   ├── User.js               # User schema & methods
│   │   └── Message.js            # Message schema
│   ├── routes/
│   │   ├── auth.js               # Authentication endpoints
│   │   ├── admin.js              # Admin endpoints
│   │   └── chat.js               # Chat endpoints
│   ├── middleware/
│   │   ├── auth.js               # JWT verification
│   │   └── validation.js         # Data validation
│   ├── server.js                 # Main server file
│   ├── socket.js                 # Socket.io configuration
│   ├── package.json
│   └── .env.example
│
├── 📁 web/                        # React Application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── AuthPages.js      # Login & Register
│   │   │   ├── ChatPage.js       # Chat interface
│   │   │   ├── AdminPanel.js     # Admin dashboard
│   │   │   └── ProfilePage.js    # User profile
│   │   ├── utils/
│   │   │   ├── api.js            # API calls
│   │   │   └── socket.js         # Socket.io client
│   │   ├── App.js                # Main App component
│   │   └── index.js              # Entry point
│   ├── public/
│   │   └── index.html            # HTML template
│   ├── package.json
│   └── .env.example
│
├── 📁 mobile/                     # React Native App
│   ├── src/
│   │   ├── screens/
│   │   │   ├── AuthScreens.js    # Login & Register screens
│   │   │   ├── ChatScreens.js    # Chat screens
│   │   │   └── OtherScreens.js   # Profile & Admin screens
│   │   └── utils/
│   │       ├── api.js            # API client
│   │       └── socket.js         # Socket.io client
│   ├── App.js                    # Main App
│   ├── index.js                  # Entry point
│   ├── app.json                  # App config
│   ├── package.json
│   └── .env.example
│
├── 📄 README.md                  # This file
├── 📄 QUICK_START.md             # Quick start guide
├── 📄 INSTALLATION.md            # Detailed installation
├── 📄 API_DOCUMENTATION.md       # API reference
├── 📄 ARCHITECTURE.md            # System architecture
├── 📄 DEPLOYMENT.md              # Deployment guide
└── 📄 .gitignore

```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v14+ ([Download](https://nodejs.org/))
- MongoDB v4.4+ ([Download](https://www.mongodb.com/try/download/community))
- npm v6+ or yarn

### 1️⃣ Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm start
```

Server will run on `http://localhost:5000`

### 2️⃣ Web Frontend Setup

```bash
cd web
cp .env.example .env
npm install
npm start
```

App will open on `http://localhost:3000`

### 3️⃣ Mobile Setup (Optional)

```bash
cd mobile
cp .env.example .env
npm install
npm run android        # For Android
# npm run ios         # For iOS
```

---

## 📖 Installation

See [INSTALLATION.md](./INSTALLATION.md) for detailed setup instructions.

### Quick Checklist
- [ ] Node.js installed
- [ ] MongoDB running
- [ ] Backend .env configured
- [ ] Web .env configured
- [ ] Mobile .env configured (optional)

---

## 💻 Usage

### Default Admin Account

First registration automatically creates an Admin account with verification ✓

```
Username: admin
Password: (any 6+ character password)
Role: admin
Verified: ✓
```

### Features to Test

1. **Register & Login**
   - Create multiple accounts
   - Test JWT token functionality

2. **Real-time Messaging**
   - Open chat in two browsers
   - Send messages - they appear instantly

3. **Admin Panel**
   - View all users
   - Verify/Unverify users
   - Delete users
   - Change roles

4. **Typing Indicators**
   - Start typing in chat
   - Other user sees "User is typing..."

5. **User Profiles**
   - View username
   - See verification status ✓
   - View role badge (Admin 👑 / User 👤)

---

## 🔌 API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference.

### Main Endpoints

```
Authentication
POST   /api/auth/register          - Create account
POST   /api/auth/login             - Login
POST   /api/auth/refresh-token     - Refresh JWT

Admin Management
GET    /api/admin/users            - Get all users
PUT    /api/admin/verify/:userId   - Verify user
PUT    /api/admin/unverify/:userId - Unverify user
DELETE /api/admin/delete/:userId   - Delete user
PUT    /api/admin/role/:userId     - Change role

Chat
GET    /api/chat/history/:roomId   - Get messages
GET    /api/chat/conversations     - Get chats
```

### Socket.io Events

```javascript
// Emit
socket.emit('join', {userId, username})
socket.emit('joinRoom', {roomId})
socket.emit('sendMessage', {roomId, content, receiverId})
socket.emit('typing', {roomId})

// Listen
socket.on('onlineUsers', users => {})
socket.on('receiveMessage', message => {})
socket.on('userTyping', data => {})
socket.on('userStoppedTyping', data => {})
```

---

## 🏗️ Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for system architecture details.

```
┌────────────────────────────────┐
│   Web Client (React) & Mobile  │
│   (React Native)               │
└────────────┬───────────────────┘
             │ HTTP/WebSocket
┌────────────▼───────────────────┐
│   API Server (Node.js/Express) │
├────────────────────────────────┤
│   - Auth Routes                │
│   - Admin Routes               │
│   - Chat Routes                │
│   - Socket.io Handler          │
└────────────┬───────────────────┘
             │ Database Query
┌────────────▼───────────────────┐
│   MongoDB Database             │
├────────────────────────────────┤
│   - Users Collection           │
│   - Messages Collection        │
└────────────────────────────────┘
```

---

## 🚀 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions.

### Quick Deploy Options

1. **Backend:** Heroku, AWS EC2, DigitalOcean
2. **Frontend:** Vercel, Netlify, AWS S3 + CloudFront
3. **Database:** MongoDB Atlas
4. **Mobile:** Google Play Store, Apple App Store

### Production Checklist

- [ ] Strong JWT secrets
- [ ] HTTPS enabled
- [ ] MongoDB Atlas connection
- [ ] CORS configured
- [ ] Error logging setup (Sentry)
- [ ] Performance monitoring
- [ ] Backup strategy

---

## 🔒 Security

- ✅ Passwords hashed with bcrypt
- ✅ JWT authentication with expiration
- ✅ Refresh token mechanism
- ✅ Role-based access control
- ✅ Input validation
- ✅ CORS protection
- ✅ SQL injection prevention

### Environment Variables

Never commit `.env` file. Use `.env.example` as template.

**Backend .env:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/telegram-clone
JWT_SECRET=your-strong-secret
REFRESH_TOKEN_SECRET=your-refresh-secret
NODE_ENV=development
```

---

## 📱 Mobile Features

### Screen Flow

```
Auth Stack
├─ Login Screen
└─ Register Screen

Tab Navigation (After Login)
├─ Chats Tab
│  ├─ Chat List Screen
│  └─ Chat Screen
├─ Profile Tab
└─ Admin Tab (Admin only)
```

### Platform Specific

- **Android:** API 21+
- **iOS:** iOS 12+

---

## 🧪 Testing

### Manual Testing

```bash
# Test API endpoints
curl -X GET http://localhost:5000/api/health

# Test Socket.io connection
# Open browser DevTools → Console
io('http://localhost:5000')
```

### Test Scenarios

1. Register two users
2. Send messages between them
3. Verify real-time delivery
4. Test admin functions
5. Test verification system

---

## 📚 Documentation

- [Quick Start Guide](./QUICK_START.md) - Get up and running in 5 minutes
- [Installation Guide](./INSTALLATION.md) - Detailed setup instructions
- [API Documentation](./API_DOCUMENTATION.md) - Complete API reference
- [Architecture Guide](./ARCHITECTURE.md) - System design and patterns
- [Deployment Guide](./DEPLOYMENT.md) - Production deployment

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Solution: Start MongoDB service
mongod
```

### Port Already in Use
```
Solution: Change port in .env
PORT=5001
```

### CORS Error
```
Solution: Verify Backend is running
and check .env configuration
```

### Real-time Messages Not Working
```
Solution: Check Socket.io connection in DevTools
and verify Backend socket configuration
```

---

## 🤝 Contributing

Contributions are welcome! 

```bash
1. Fork the repository
2. Create feature branch (git checkout -b feature/amazing-feature)
3. Commit changes (git commit -m 'Add amazing feature')
4. Push to branch (git push origin feature/amazing-feature)
5. Open Pull Request
```

---

## 📄 License

This project is open source and available for personal and commercial use.

---

## 👨‍💻 Author

Built with ❤️ for learning and production use.

---

## 🙏 Acknowledgments

- Inspired by Telegram
- Built with modern technologies
- Community support

---

## 📞 Support

For issues and questions:
1. Check documentation files
2. Review API Documentation
3. Check Troubleshooting section
4. Open an issue on GitHub

---

## 🎉 Ready to Build?

```bash
# Get started now!
cd telegram-clone

# Start all services
# Terminal 1: Backend
cd backend && npm start

# Terminal 2: Web
cd web && npm start

# Terminal 3: Mobile (optional)
cd mobile && npm run android
```

**Happy Coding!** 🚀

---

## 📊 Project Stats

- **Lines of Code:** 3000+
- **Components:** 15+
- **API Endpoints:** 10+
- **Socket Events:** 8+
- **Database Collections:** 2
- **Supported Platforms:** 3 (Web, Android, iOS)

---

**Version:** 1.0.0  
**Last Updated:** January 2024  
**Status:** ✅ Production Ready

