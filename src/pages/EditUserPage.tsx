import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { User } from '../types/User';
import { useAppSelector, useAppDispatch, updateUser } from '../store';

const EditUserPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  // Get users from Redux store
  const { users } = useAppSelector((state) => state.users);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    company: '',
    street: '',
    suite: '',
    city: '',
    zipcode: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userNotFound, setUserNotFound] = useState(false);

  // Load user data when component mounts
  useEffect(() => {
    if (id && users.length > 0) {
      const user = users.find(u => u.id === parseInt(id));
      if (user) {
        setFormData({
          name: user.name,
          email: user.email,
          phone: user.phone,
          website: user.website,
          company: user.company.name,
          street: user.address.street,
          suite: user.address.suite,
          city: user.address.city,
          zipcode: user.address.zipcode
        });
      } else {
        setUserNotFound(true);
      }
    }
  }, [id, users]);

  // Handle input changes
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

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    // Name validation (required)
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    // Email validation (required and format)
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email format is invalid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Find the original user
    const originalUser = users.find(u => u.id === parseInt(id || '0'));
    if (!originalUser) {
      setIsSubmitting(false);
      return;
    }

    // Create updated user object
    const updatedUser: User = {
      ...originalUser,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      website: formData.website,
      company: {
        ...originalUser.company,
        name: formData.company
      },
      address: {
        ...originalUser.address,
        street: formData.street,
        suite: formData.suite,
        city: formData.city,
        zipcode: formData.zipcode
      }
    };

    // Simulate API call with timeout
    setTimeout(() => {
      // Update user in Redux store
      dispatch(updateUser(updatedUser));
      setIsSubmitting(false);
      
      // Navigate 
      navigate('/');
    }, 1000);
  };

  if (userNotFound) {
    return (
      <div className="main-container">
        <div className="error-container">
          <i className="bi bi-exclamation-triangle"></i>
          <h3>User Not Found</h3>
          <p>The user you're looking for doesn't exist.</p>
          <button className="btn-primary" onClick={() => navigate('/')}>
            Back to Users
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-container">
      {/* Header */}
      <div className="header">
        <h1>Edit User</h1>
        <p>Update user information below</p>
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
                  <label className="input-label">Suite</label>
                  <input
                    type="text"
                    className="form-input"
                    name="suite"
                    value={formData.suite}
                    onChange={handleInputChange}
                    placeholder="Enter suite"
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
              <button 
                type="submit" 
                className="btn-primary"
                disabled={isSubmitting}
              >
                {/* Show spinner when submitting */}
                {isSubmitting ? (
                  <>
                    <div className="spinner"></div>
                    Updating...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle"></i>
                    Update User
                  </>
                )}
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

export default EditUserPage;
