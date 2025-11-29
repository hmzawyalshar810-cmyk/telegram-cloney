import express from 'express';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

dotenv.config();

const app = express();
const server = createServer(app);

// Socket.io setup
const io = new SocketIOServer(server, {
  cors: {
    origin: ['http://localhost:3000', 'http://localhost:8081', '*'],
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:8081', '*'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============ IN-MEMORY DATA STORAGE ============
const users = [];
const messages = [];
const connectedUsers = new Map();

// Admin user (first user)
const adminUser = {
  _id: 'admin123',
  username: 'admin',
  email: 'admin@telegram.com',
  password: bcrypt.hashSync('admin123', 10),
  role: 'admin',
  verified: true,
  createdAt: new Date()
};
users.push(adminUser);

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key';

// ============ AUTH ROUTES ============
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }

    const existingUser = users.find(u => u.username === username || u.email === email);
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const isFirstUser = users.length === 1; // Only admin exists

    const newUser = {
      _id: 'user' + Date.now(),
      username,
      email,
      password: bcrypt.hashSync(password, 10),
      role: isFirstUser ? 'admin' : 'user',
      verified: isFirstUser ? true : false,
      createdAt: new Date()
    };

    users.push(newUser);

    const accessToken = jwt.sign(
      { userId: newUser._id, username: newUser.username, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const refreshToken = jwt.sign(
      { userId: newUser._id },
      JWT_REFRESH_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      success: true,
      message: isFirstUser ? 'Admin account created' : 'User registered successfully',
      token: accessToken,
      refreshToken,
      user: { ...newUser, password: undefined }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password required' });
    }

    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isValidPassword = bcrypt.compareSync(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const accessToken = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const refreshToken = jwt.sign(
      { userId: user._id },
      JWT_REFRESH_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token: accessToken,
      refreshToken,
      user: { ...user, password: undefined }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/auth/refresh-token', (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({ success: false, message: 'Refresh token required' });
    }

    const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
    const user = users.find(u => u._id === decoded.userId);

    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    const newAccessToken = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token: newAccessToken
    });
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid refresh token' });
  }
});

// ============ ADMIN ROUTES ============
const verifyAdmin = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) throw new Error('No token');
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== 'admin') throw new Error('Not admin');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ success: false, message: 'Unauthorized' });
  }
};

app.get('/api/admin/users', verifyAdmin, (req, res) => {
  res.json({
    success: true,
    users: users.map(u => ({ ...u, password: undefined }))
  });
});

app.put('/api/admin/verify/:userId', verifyAdmin, (req, res) => {
  const user = users.find(u => u._id === req.params.userId);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  user.verified = true;
  res.json({ success: true, message: 'User verified', user: { ...user, password: undefined } });
});

app.put('/api/admin/unverify/:userId', verifyAdmin, (req, res) => {
  const user = users.find(u => u._id === req.params.userId);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  user.verified = false;
  res.json({ success: true, message: 'User unverified', user: { ...user, password: undefined } });
});

app.delete('/api/admin/delete/:userId', verifyAdmin, (req, res) => {
  if (req.params.userId === req.user.userId) {
    return res.status(400).json({ success: false, message: 'Cannot delete yourself' });
  }
  const index = users.findIndex(u => u._id === req.params.userId);
  if (index === -1) return res.status(404).json({ success: false, message: 'User not found' });
  users.splice(index, 1);
  res.json({ success: true, message: 'User deleted' });
});

app.put('/api/admin/role/:userId', verifyAdmin, (req, res) => {
  const { role } = req.body;
  const user = users.find(u => u._id === req.params.userId);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  user.role = role;
  res.json({ success: true, message: 'Role updated', user: { ...user, password: undefined } });
});

// ============ CHAT ROUTES ============
app.get('/api/chat/history/:roomId', (req, res) => {
  const roomMessages = messages.filter(m => m.roomId === req.params.roomId);
  res.json({ success: true, messages: roomMessages });
});

app.get('/api/chat/conversations', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'Unauthorized' });
  
  const decoded = jwt.verify(token, JWT_SECRET);
  const userMessages = messages.filter(m => m.senderId === decoded.userId || m.receiverId === decoded.userId);
  
  res.json({
    success: true,
    conversations: users.map(u => ({
      user: { ...u, password: undefined },
      lastMessage: userMessages.reverse()[0] || null
    }))
  });
});

// ============ HEALTH CHECK ============
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running (Demo Mode - In-Memory Data)',
    timestamp: new Date(),
    users: users.length,
    messages: messages.length
  });
});

// ============ SOCKET.IO ============
io.on('connection', (socket) => {
  console.log('✓ User connected:', socket.id);

  socket.on('userOnline', (data) => {
    connectedUsers.set(data.userId, { socketId: socket.id, username: data.username });
    io.emit('onlineUsers', Array.from(connectedUsers.values()));
  });

  socket.on('sendMessage', (data) => {
    const message = {
      _id: 'msg' + Date.now(),
      senderId: data.senderId,
      senderUsername: data.senderUsername,
      receiverId: data.receiverId,
      content: data.content,
      roomId: data.roomId,
      createdAt: new Date(),
      messageType: 'private'
    };
    messages.push(message);
    
    const receiverSocket = connectedUsers.get(data.receiverId);
    if (receiverSocket) {
      io.to(receiverSocket.socketId).emit('receiveMessage', message);
    }
    io.to(socket.id).emit('messageSent', message);
  });

  socket.on('typing', (data) => {
    const receiverSocket = connectedUsers.get(data.receiverId);
    if (receiverSocket) {
      io.to(receiverSocket.socketId).emit('userTyping', { 
        senderUsername: data.senderUsername,
        senderId: data.senderId
      });
    }
  });

  socket.on('stopTyping', (data) => {
    const receiverSocket = connectedUsers.get(data.receiverId);
    if (receiverSocket) {
      io.to(receiverSocket.socketId).emit('userStoppedTyping', { senderId: data.senderId });
    }
  });

  socket.on('disconnect', () => {
    console.log('✗ User disconnected:', socket.id);
    for (let [userId, user] of connectedUsers.entries()) {
      if (user.socketId === socket.id) {
        connectedUsers.delete(userId);
        break;
      }
    }
    io.emit('onlineUsers', Array.from(connectedUsers.values()));
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  Telegram Clone Backend Server         ║
║  Running on port: ${PORT}                 ║
║  Environment: DEMO MODE (In-Memory)    ║
║  ⚠ Data will NOT persist after restart ║
╚════════════════════════════════════════╝

📝 Demo Users:
   - Username: admin
   - Password: admin123

  `);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

export default { app, server, io };
