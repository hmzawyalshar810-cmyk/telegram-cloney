import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = process.env.API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL
});

// Add token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (username, password) =>
    api.post('/auth/register', { username, password }),
  
  login: (username, password) =>
    api.post('/auth/login', { username, password }),
  
  refreshToken: (refreshToken) =>
    api.post('/auth/refresh-token', { refreshToken })
};

export const adminAPI = {
  getUsers: () => api.get('/admin/users'),
  
  verifyUser: (userId) =>
    api.put(`/admin/verify/${userId}`),
  
  unverifyUser: (userId) =>
    api.put(`/admin/unverify/${userId}`),
  
  deleteUser: (userId) =>
    api.delete(`/admin/delete/${userId}`),
  
  changeRole: (userId, role) =>
    api.put(`/admin/role/${userId}`, { role })
};

export const chatAPI = {
  getHistory: (roomId, limit = 50, skip = 0) =>
    api.get(`/chat/history/${roomId}`, { params: { limit, skip } }),
  
  getConversations: () =>
    api.get('/chat/conversations')
};

export default api;
