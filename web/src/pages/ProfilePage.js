import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfilePage.css';

export const ProfilePage = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1>👤 My Profile</h1>
        </div>

        {user && (
          <div className="profile-card">
            <div className="profile-info">
              <div className="info-group">
                <label>Username:</label>
                <p>{user.username}</p>
              </div>

              <div className="info-group">
                <label>Verified:</label>
                <p className={user.verified ? 'verified' : 'not-verified'}>
                  {user.verified ? '✓ Yes' : '✗ No'}
                </p>
              </div>

              <div className="info-group">
                <label>Role:</label>
                <p>{user.role === 'admin' ? '👑 Admin' : '👤 User'}</p>
              </div>

              <div className="info-group">
                <label>Member Since:</label>
                <p>{new Date(user.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="profile-actions">
              <button onClick={() => navigate('/chat')}>Back to Chat</button>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
