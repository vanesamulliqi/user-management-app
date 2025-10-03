import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../store';
import { User } from '../types/User';

const UserDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { users } = useAppSelector((state) => state.users);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (id) {
      const foundUser = users.find(u => u.id === parseInt(id));
      if (foundUser) {
        setUser(foundUser);
      } else {
        // User not found, redirect to users list
        navigate('/');
      }
    }
  }, [id, users, navigate]);

  if (!user) {
    return (
      <div className="main-container">
        <div className="loading">
          <div className="spinner"></div>
          <h3>Loading user...</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="main-container">
      {/* Header */}
      <div className="header">
        <h1>User Details</h1>
        <p>Complete information for {user.name}</p>
      </div>

      {/* User Profile Card */}
      <div className="details-container">
        <div className="profile-card">
          {/* Profile Header */}
          <div className="profile-header">
            <div className="user-avatar large">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h2 className="user-name">{user.name}</h2>
              <p className="user-username">@{user.username}</p>
            </div>
            <div className="profile-actions">
              <button 
                className="btn-secondary"
                onClick={() => navigate('/')}
              >
                <i className="bi bi-arrow-left"></i>
                Back to Users
              </button>
            </div>
          </div>

          {/* Profile Content */}
          <div className="profile-content">
            <div className="details-grid">
              {/* Contact Information */}
              <div className="details-section">
                <h3 className="section-title">
                  <i className="bi bi-person"></i>
                  Contact Information
                </h3>
                <div className="details-list">
                  <div className="detail-item">
                    <span className="detail-label">Email</span>
                    <span className="detail-value">
                      <a href={`mailto:${user.email}`}>{user.email}</a>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Phone</span>
                    <span className="detail-value">
                      <a href={`tel:${user.phone}`}>{user.phone}</a>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Website</span>
                    <span className="detail-value">
                      <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
                        {user.website}
                      </a>
                    </span>
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="details-section">
                <h3 className="section-title">
                  <i className="bi bi-geo-alt"></i>
                  Address
                </h3>
                <div className="details-list">
                  <div className="detail-item">
                    <span className="detail-label">Street</span>
                    <span className="detail-value">{user.address.street}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Suite</span>
                    <span className="detail-value">{user.address.suite}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">City</span>
                    <span className="detail-value">{user.address.city}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Zipcode</span>
                    <span className="detail-value">{user.address.zipcode}</span>
                  </div>
                </div>
              </div>

              {/* Company Information */}
              <div className="details-section">
                <h3 className="section-title">
                  <i className="bi bi-building"></i>
                  Company
                </h3>
                <div className="details-list">
                  <div className="detail-item">
                    <span className="detail-label">Name</span>
                    <span className="detail-value">{user.company.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Catch Phrase</span>
                    <span className="detail-value">{user.company.catchPhrase}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Business</span>
                    <span className="detail-value">{user.company.bs}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="profile-footer">
              <div className="action-buttons">
                <button 
                  className="btn-primary"
                  onClick={() => navigate(`/edit-user/${user.id}`)}
                >
                  <i className="bi bi-pencil"></i>
                  Edit User
                </button>
                <button 
                  className="btn-secondary"
                  onClick={() => navigate('/')}
                >
                  <i className="bi bi-list"></i>
                  View All Users
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsPage;