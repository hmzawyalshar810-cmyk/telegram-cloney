import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../utils/api';
import './AdminPanel.css';

export const AdminPanel = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/chat');
      return;
    }

    loadUsers();
  }, [user, navigate]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getUsers();
      setUsers(response.data.data);
    } catch (err) {
      setError('Failed to load users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (userId) => {
    try {
      await adminAPI.verifyUser(userId);
      loadUsers();
    } catch (err) {
      setError('Failed to verify user');
    }
  };

  const handleUnverify = async (userId) => {
    try {
      await adminAPI.unverifyUser(userId);
      loadUsers();
    } catch (err) {
      setError('Failed to unverify user');
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await adminAPI.deleteUser(userId);
        loadUsers();
      } catch (err) {
        setError('Failed to delete user');
      }
    }
  };

  const handleChangeRole = async (userId, newRole) => {
    try {
      await adminAPI.changeRole(userId, newRole);
      loadUsers();
    } catch (err) {
      setError('Failed to change user role');
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>👑 Admin Panel</h1>
        <button onClick={() => navigate('/chat')}>Back to Chat</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading users...</div>
      ) : (
        <div className="users-table">
          <table>
            <thead>
              <tr>
                <th>Username</th>
                <th>Role</th>
                <th>Verified</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.username}</td>
                  <td>
                    <select
                      value={u.role}
                      onChange={(e) => handleChangeRole(u._id, e.target.value)}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td>
                    <span className={u.verified ? 'verified' : 'not-verified'}>
                      {u.verified ? '✓ Yes' : '✗ No'}
                    </span>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="actions">
                    {!u.verified && (
                      <button className="verify-btn" onClick={() => handleVerify(u._id)}>
                        Verify
                      </button>
                    )}
                    {u.verified && (
                      <button className="unverify-btn" onClick={() => handleUnverify(u._id)}>
                        Unverify
                      </button>
                    )}
                    {u._id !== user._id && (
                      <button className="delete-btn" onClick={() => handleDelete(u._id)}>
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
