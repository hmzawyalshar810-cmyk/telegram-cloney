import io from 'socket.io-client';

const SOCKET_URL = process.env.SOCKET_URL || 'http://localhost:5000';

let socket = null;

export const connectSocket = (userId, username) => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      transports: ['websocket', 'polling']
    });

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
      socket.emit('join', { userId, username });
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  }

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const getSocket = () => socket;

export const joinRoom = (roomId) => {
  if (socket) {
    socket.emit('joinRoom', { roomId });
  }
};

export const sendMessage = (roomId, content, receiverId = null) => {
  if (socket) {
    socket.emit('sendMessage', { roomId, content, receiverId });
  }
};

export const onReceiveMessage = (callback) => {
  if (socket) {
    socket.on('receiveMessage', callback);
  }
};

export const onOnlineUsers = (callback) => {
  if (socket) {
    socket.on('onlineUsers', callback);
  }
};

export const emitTyping = (roomId) => {
  if (socket) {
    socket.emit('typing', { roomId });
  }
};

export const emitStopTyping = (roomId) => {
  if (socket) {
    socket.emit('stopTyping', { roomId });
  }
};

export const onUserTyping = (callback) => {
  if (socket) {
    socket.on('userTyping', callback);
  }
};

export const onUserStoppedTyping = (callback) => {
  if (socket) {
    socket.on('userStoppedTyping', callback);
  }
};
