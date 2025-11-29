import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { chatAPI, adminAPI } from '../utils/api';
import { connectSocket, joinRoom, sendMessage, onReceiveMessage, onOnlineUsers, emitTyping, emitStopTyping, onUserTyping, onUserStoppedTyping } from '../utils/socket';
import './ChatPage.css';

export const ChatPage = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedUsername, setSelectedUsername] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typing, setTyping] = useState({});
  const [conversations, setConversations] = useState([]);
  const typingTimeoutRef = React.useRef(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Connect socket
    connectSocket(user._id, user.username);

    // Load conversations and users
    loadConversations();
    if (user.role === 'admin') {
      loadUsers();
    }

    // Socket listeners
    onReceiveMessage((message) => {
      if (selectedUserId && (message.senderId === selectedUserId || message.senderId === user._id)) {
        setMessages(prev => [...prev, message]);
      }
    });

    onOnlineUsers((users) => {
      setOnlineUsers(users);
    });

    onUserTyping(({ username, roomId }) => {
      if (roomId.includes(selectedUserId)) {
        setTyping(prev => ({ ...prev, [username]: true }));
      }
    });

    onUserStoppedTyping(({ username, roomId }) => {
      if (roomId.includes(selectedUserId)) {
        setTyping(prev => ({ ...prev, [username]: false }));
      }
    });

    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, [user, navigate, selectedUserId]);

  const loadConversations = async () => {
    try {
      const response = await chatAPI.getConversations();
      setConversations(response.data.data);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    }
  };

  const loadUsers = async () => {
    try {
      const response = await adminAPI.getUsers();
      setUsers(response.data.data.filter(u => u._id !== user._id));
    } catch (error) {
      console.error('Failed to load users:', error);
    }
  };

  const selectUser = async (userId, username) => {
    setSelectedUserId(userId);
    setSelectedUsername(username);
    setMessages([]);
    setTyping({});

    const roomId = [user._id, userId].sort().join('-');
    joinRoom(roomId);

    try {
      const response = await chatAPI.getHistory(roomId);
      setMessages(response.data.data);
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedUserId) return;

    const roomId = [user._id, selectedUserId].sort().join('-');
    sendMessage(roomId, messageInput, selectedUserId);
    
    // Add message optimistically
    setMessages(prev => [...prev, {
      senderId: user._id,
      senderUsername: user.username,
      content: messageInput,
      createdAt: new Date(),
      roomId
    }]);
    
    setMessageInput('');
    setTyping({});
  };

  const handleTyping = () => {
    if (!selectedUserId) return;
    
    const roomId = [user._id, selectedUserId].sort().join('-');
    emitTyping(roomId);

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      emitStopTyping(roomId);
    }, 1000);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="chat-page">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>💬 Chats</h2>
          <div className="user-info">
            <span>{user.username} {user.verified && '✓'}</span>
            {user.role === 'admin' && <span className="admin-badge">👑</span>}
          </div>
        </div>

        <div className="conversations-list">
          <h3>Conversations</h3>
          {conversations.map((conv) => (
            <div
              key={conv._id}
              className={`conversation-item ${selectedUserId === conv.otherUserId ? 'active' : ''}`}
              onClick={() => selectUser(conv.otherUserId, conv.otherUsername)}
            >
              <div className="conversation-name">{conv.otherUsername}</div>
              <div className="conversation-preview">{conv.lastMessage}</div>
            </div>
          ))}
        </div>

        <div className="users-list">
          <h3>Users</h3>
          {users.map((u) => (
            <div
              key={u._id}
              className={`user-item ${selectedUserId === u._id ? 'active' : ''}`}
              onClick={() => selectUser(u._id, u.username)}
            >
              <span>{u.username}</span>
              {u.verified && <span className="verified">✓</span>}
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          {user.role === 'admin' && (
            <button className="admin-btn" onClick={() => navigate('/admin')}>
              👑 Admin Panel
            </button>
          )}
          <button className="profile-btn" onClick={() => navigate('/profile')}>
            👤 Profile
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="chat-container">
        {selectedUserId ? (
          <>
            <div className="chat-header">
              <h3>{selectedUsername}</h3>
              <div className="online-status">
                {onlineUsers.some(u => u.userId === selectedUserId) ? '🟢 Online' : '🔴 Offline'}
              </div>
            </div>

            <div className="messages-container">
              {messages.map((msg, index) => (
                <div key={index} className={`message ${msg.senderId === user._id ? 'sent' : 'received'}`}>
                  <div className="message-sender">{msg.senderUsername}</div>
                  <div className="message-content">{msg.content}</div>
                  <div className="message-time">
                    {new Date(msg.createdAt).toLocaleTimeString()}
                  </div>
                </div>
              ))}
              {Object.entries(typing).map(([username, isTyping]) => 
                isTyping && (
                  <div key={username} className="typing-indicator">
                    <span>{username} is typing...</span>
                  </div>
                )
              )}
            </div>

            <form className="message-input-container" onSubmit={handleSendMessage}>
              <input
                type="text"
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => {
                  setMessageInput(e.target.value);
                  handleTyping();
                }}
              />
              <button type="submit">Send</button>
            </form>
          </>
        ) : (
          <div className="no-chat-selected">
            <div className="no-chat-icon">💬</div>
            <p>Select a user to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
};
