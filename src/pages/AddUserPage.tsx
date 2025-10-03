import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../store';
import { addUser } from '../store';
import { User } from '../types/User';

const AddUserPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    phone: '',
    website: '',
    company: '',
    street: '',
    city: '',
    zipcode: ''
  });
  
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    // Email regex for validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Create new user object
    const newUser: User = {
      id: Date.now(),
      name: formData.name,
      username: formData.username || formData.name.toLowerCase().replace(/\s+/g, ''),
      email: formData.email,
      phone: formData.phone,
      website: formData.website,
      address: {
        street: formData.street,
        suite: '',
        city: formData.city,
        zipcode: formData.zipcode,
        geo: { lat: '', lng: '' }
      },
      company: {
        name: formData.company,
        catchPhrase: '',
        bs: ''
      }
    };
// Dispatch add user action
    dispatch(addUser(newUser));
    navigate('/');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <div className="main-container">
      {/* Header */}
      <div className="header">
        <h1>Add New User</h1>
        <p>Fill in the form below to add a new user</p>
      </div>

      {/* Form Container */}
      <div className="form-container">
        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              {/* Personal Info Section */}
              <div className="form-section">
                <h3 className="section-title">Personal Information</h3>
                
                <div className="input-group">
                  <label className="input-label">
                    Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="input-group">
                  <label className="input-label">
                    Email <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="input-group">
                  <label className="input-label">Username</label>
                  <input
                    type="text"
                    className="form-input"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder="Enter username (optional)"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Phone</label>
                  <input
                    type="text"
                    className="form-input"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Website</label>
                  <input
                    type="text"
                    className="form-input"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="Enter website URL"
                  />
                </div>
              </div>

              {/* Company , Address Section */}
              <div className="form-section">
                <h3 className="section-title">Company & Address</h3>
                
                <div className="input-group">
                  <label className="input-label">Company</label>
                  <input
                    type="text"
                    className="form-input"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Enter company name"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Street</label>
                  <input
                    type="text"
                    className="form-input"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    placeholder="Enter street address"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">City</label>
                  <input
                    type="text"
                    className="form-input"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Enter city"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Zipcode</label>
                  <input
                    type="text"
                    className="form-input"
                    name="zipcode"
                    value={formData.zipcode}
                    onChange={handleInputChange}
                    placeholder="Enter zipcode"
                  />
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                <i className="bi bi-plus-circle"></i>
                Add User
              </button>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => navigate('/')}
              >
                <i className="bi bi-x-circle"></i>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddUserPage;
