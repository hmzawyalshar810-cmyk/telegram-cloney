import Message from './models/Message.js';

export const initializeSocket = (io) => {
  // Track connected users
  const connectedUsers = new Map();

  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    // User joins
    socket.on('join', (data) => {
      const { userId, username } = data;
      socket.userId = userId;
      socket.username = username;
      connectedUsers.set(userId, { socketId: socket.id, username });

      // Emit updated online users
      io.emit('onlineUsers', Array.from(connectedUsers.values()));
      console.log(`User ${username} (${userId}) joined`);
    });

    // Join room (general or private)
    socket.on('joinRoom', (data) => {
      const { roomId } = data;
      socket.join(roomId);
      console.log(`User ${socket.username} joined room: ${roomId}`);
    });

    // Send message
    socket.on('sendMessage', async (data) => {
      try {
        const { roomId, content, receiverId } = data;

        // Create message in database
        const message = new Message({
          senderId: socket.userId,
          senderUsername: socket.username,
          receiverId: receiverId || null,
          roomId,
          messageType: receiverId ? 'private' : 'general',
          content
        });

        await message.save();

        // Emit message to room
        io.to(roomId).emit('receiveMessage', {
          _id: message._id,
          senderId: message.senderId,
          senderUsername: message.senderUsername,
          content: message.content,
          createdAt: message.createdAt,
          roomId: message.roomId
        });

        console.log(`Message sent in room ${roomId}`);
      } catch (error) {
        console.error('Error sending message:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Typing indicator
    socket.on('typing', (data) => {
      const { roomId } = data;
      socket.to(roomId).emit('userTyping', {
        username: socket.username,
        roomId
      });
    });

    // Stop typing
    socket.on('stopTyping', (data) => {
      const { roomId } = data;
      socket.to(roomId).emit('userStoppedTyping', {
        username: socket.username,
        roomId
      });
    });

    // User disconnects
    socket.on('disconnect', () => {
      connectedUsers.delete(socket.userId);
      io.emit('onlineUsers', Array.from(connectedUsers.values()));
      console.log(`User ${socket.username} disconnected`);
    });

    // Error handling
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  });
};
