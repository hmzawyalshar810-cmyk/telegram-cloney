# Telegram Clone - API Documentation

## 🔌 Base URL

```
Development:  http://localhost:5000/api
Production:   https://your-domain.com/api
```

---

## 🔐 Authentication

جميع الـ endpoints المحمية تتطلب `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 📋 Authentication Routes

### 1. Register

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "username": "john",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully!",
  "token": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "username": "john",
    "role": "user",
    "verified": false,
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  }
}
```

**ملاحظة:** أول حساب يصبح Admin + Verified تلقائياً

---

### 2. Login

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "username": "john",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "username": "john",
    "role": "user",
    "verified": false,
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  }
}
```

**Error (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 3. Refresh Token

**Endpoint:** `POST /auth/refresh-token`

**Request Body:**
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGc..."
}
```

---

## 👥 Admin Routes

### 1. Get All Users

**Endpoint:** `GET /admin/users`

**Headers:** 
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "username": "john",
      "role": "admin",
      "verified": true,
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "username": "jane",
      "role": "user",
      "verified": false,
      "createdAt": "2024-01-15T11:00:00Z",
      "updatedAt": "2024-01-15T11:00:00Z"
    }
  ]
}
```

---

### 2. Verify User

**Endpoint:** `PUT /admin/verify/:userId`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "User verified successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "username": "jane",
    "verified": true
  }
}
```

---

### 3. Unverify User

**Endpoint:** `PUT /admin/unverify/:userId`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "User unverified successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "username": "jane",
    "verified": false
  }
}
```

---

### 4. Delete User

**Endpoint:** `DELETE /admin/delete/:userId`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

### 5. Change User Role

**Endpoint:** `PUT /admin/role/:userId`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "role": "admin"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User role updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "username": "jane",
    "role": "admin"
  }
}
```

---

## 💬 Chat Routes

### 1. Get Chat History

**Endpoint:** `GET /chat/history/:roomId`

**Headers:**
```
Authorization: Bearer <user_token>
```

**Query Parameters:**
```
?limit=50&skip=0
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439015",
      "senderId": "507f1f77bcf86cd799439011",
      "senderUsername": "john",
      "receiverId": "507f1f77bcf86cd799439012",
      "roomId": "507f1f77bcf86cd799439011-507f1f77bcf86cd799439012",
      "messageType": "private",
      "content": "Hello Jane!",
      "createdAt": "2024-01-15T10:00:00Z"
    },
    {
      "_id": "507f1f77bcf86cd799439016",
      "senderId": "507f1f77bcf86cd799439012",
      "senderUsername": "jane",
      "receiverId": "507f1f77bcf86cd799439011",
      "roomId": "507f1f77bcf86cd799439011-507f1f77bcf86cd799439012",
      "messageType": "private",
      "content": "Hi John!",
      "createdAt": "2024-01-15T10:01:00Z"
    }
  ]
}
```

---

### 2. Get Conversations

**Endpoint:** `GET /chat/conversations`

**Headers:**
```
Authorization: Bearer <user_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011-507f1f77bcf86cd799439012",
      "lastMessage": "Hi John!",
      "lastTimestamp": "2024-01-15T10:01:00Z",
      "otherUserId": "507f1f77bcf86cd799439012",
      "otherUsername": "jane"
    }
  ]
}
```

---

## 🔌 Socket.io Events

### Client to Server

#### 1. Join

```javascript
socket.emit('join', {
  userId: "507f1f77bcf86cd799439011",
  username: "john"
});
```

#### 2. Join Room

```javascript
socket.emit('joinRoom', {
  roomId: "507f1f77bcf86cd799439011-507f1f77bcf86cd799439012"
});
```

#### 3. Send Message

```javascript
socket.emit('sendMessage', {
  roomId: "507f1f77bcf86cd799439011-507f1f77bcf86cd799439012",
  content: "Hello Jane!",
  receiverId: "507f1f77bcf86cd799439012"
});
```

#### 4. Typing

```javascript
socket.emit('typing', {
  roomId: "507f1f77bcf86cd799439011-507f1f77bcf86cd799439012"
});
```

#### 5. Stop Typing

```javascript
socket.emit('stopTyping', {
  roomId: "507f1f77bcf86cd799439011-507f1f77bcf86cd799439012"
});
```

---

### Server to Client

#### 1. Online Users

```javascript
socket.on('onlineUsers', (users) => {
  console.log(users);
  // [
  //   { userId: "...", socketId: "...", username: "john" },
  //   { userId: "...", socketId: "...", username: "jane" }
  // ]
});
```

#### 2. Receive Message

```javascript
socket.on('receiveMessage', (message) => {
  console.log(message);
  // {
  //   _id: "...",
  //   senderId: "...",
  //   senderUsername: "john",
  //   content: "Hello Jane!",
  //   createdAt: "2024-01-15T10:00:00Z",
  //   roomId: "..."
  // }
});
```

#### 3. User Typing

```javascript
socket.on('userTyping', ({ username, roomId }) => {
  console.log(`${username} is typing...`);
});
```

#### 4. User Stopped Typing

```javascript
socket.on('userStoppedTyping', ({ username, roomId }) => {
  console.log(`${username} stopped typing`);
});
```

---

## 🔍 Room ID Generation

لـ Private Conversations:

```javascript
const roomId = [userId1, userId2].sort().join('-');

// مثال:
// userId1 = "507f1f77bcf86cd799439011"
// userId2 = "507f1f77bcf86cd799439012"
// roomId = "507f1f77bcf86cd799439011-507f1f77bcf86cd799439012"
```

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "param": "username",
      "msg": "Username must be between 3 and 30 characters"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied. Admin privileges required."
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "User not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## 📝 Code Examples

### JavaScript/React

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Register
const register = async (username, password) => {
  const res = await axios.post(`${API_URL}/auth/register`, {
    username,
    password
  });
  return res.data;
};

// Login
const login = async (username, password) => {
  const res = await axios.post(`${API_URL}/auth/login`, {
    username,
    password
  });
  return res.data;
};

// Get Users (Admin)
const getUsers = async (token) => {
  const res = await axios.get(`${API_URL}/admin/users`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.data;
};
```

### cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "john", "password": "pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "john", "password": "pass123"}'

# Get Users (Admin)
curl -X GET http://localhost:5000/api/admin/users \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🚦 Rate Limiting (مستقبلاً)

```javascript
// سيتم إضافة:
POST /api/auth/login - 5 attempts per 15 minutes
POST /api/chat/sendMessage - 100 messages per minute
```

---

استمتع بـ API Documentation! 📚
