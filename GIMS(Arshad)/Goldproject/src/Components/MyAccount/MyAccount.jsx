
import React, { useEffect, useState } from 'react';
import {
  updateProfile,
  updateEmail,
  updatePassword
} from 'firebase/auth';
import { auth } from '../../firebase';
import './MyAccount.css';

const MyAccount = () => {
  const user = auth.currentUser;

  const [formData, setFormData] = useState({
    username: localStorage.getItem('username') || '',
    email: user?.email || localStorage.getItem('email') || '',
    phone: localStorage.getItem('phone') || ''
  });

  const [photo, setPhoto] = useState(
    localStorage.getItem('profilePhoto') || ''
  );

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        email: user.email || prev.email,
        username: localStorage.getItem('username') ||
          user.displayName || prev.username
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone' && !/^\d{0,10}$/.test(value)) {
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Image size must be less than 2 MB.');
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPhoto(reader.result);
      setError('');
    };

    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!user) {
      setError('Please login again.');
      return;
    }

    if (!formData.username.trim()) {
      setError('Please enter your name.');
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!formData.email.trim()) {
      setError('Please enter your email.');
      return;
    }

    setLoading(true);

    try {
      await updateProfile(user, {
        displayName: formData.username.trim()
      });

      if (formData.email.trim() !== user.email) {
        await updateEmail(user, formData.email.trim());
      }

      localStorage.setItem('username', formData.username.trim());
      localStorage.setItem('phone', formData.phone);
      localStorage.setItem('email', formData.email.trim());

      if (photo) {
        localStorage.setItem('profilePhoto', photo);
      }

      setMessage('Profile updated successfully!');
    } catch (err) {
      console.error(err);

      if (err.code === 'auth/requires-recent-login') {
        setError('For security, please logout and login again before changing your email.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else {
        setError(err.message || 'Unable to update profile.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!user) {
      setError('Please login again.');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }

    try {
      await updatePassword(user, newPassword);

      setNewPassword('');
      setConfirmPassword('');
      setMessage('Password changed successfully!');
    } catch (err) {
      console.error(err);

      if (err.code === 'auth/requires-recent-login') {
        setError('For security, please logout and login again before changing your password.');
      } else {
        setError(err.message || 'Unable to change password.');
      }
    }
  };

  return (
    <div className="my-account-page">

      <div className="account-heading">
        <div>
          <span className="account-subtitle">GOLDCRAFT ACCOUNT</span>
          <h1>My Account</h1>
          <p>Manage your personal information and account settings.</p>
        </div>
      </div>

      {message && (
        <div className="account-message success-message">
          <i className="fa-solid fa-circle-check"></i>
          {message}
        </div>
      )}

      {error && (
        <div className="account-message error-message">
          <i className="fa-solid fa-circle-exclamation"></i>
          {error}
        </div>
      )}

      <div className="account-card">

        <div className="account-card-heading">
          <i className="fa-solid fa-user-pen"></i>
          <div>
            <h2>Edit Profile</h2>
            <p>Update your personal details</p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile}>

          <div className="account-photo-section">
            <div className="account-photo">
              {photo ? (
                <img src={photo} alt="Profile" />
              ) : (
                <i className="fa-solid fa-user"></i>
              )}
            </div>

            <div className="photo-controls">
              <h3>Profile Photo</h3>
              <p>Choose an image up to 2 MB.</p>
              <label className="photo-upload-button">
                <i className="fa-solid fa-camera"></i>
                Change Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  hidden
                />
              </label>
            </div>
          </div>

          <div className="account-form-grid">

            <div className="account-field">
              <label>User Name</label>
              <div className="account-input">
                <i className="fa-solid fa-user"></i>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>
            </div>

            <div className="account-field">
              <label>Email ID</label>
              <div className="account-input">
                <i className="fa-solid fa-envelope"></i>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="account-field">
              <label>Mobile Number</label>
              <div className="account-input">
                <i className="fa-solid fa-phone"></i>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter 10 digit mobile number"
                  maxLength="10"
                  required
                />
              </div>
            </div>

          </div>

          <div className="account-actions">
            <button type="submit" disabled={loading}>
              <i className="fa-solid fa-floppy-disk"></i>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>

            <button
              type="button"
              className="account-cancel-button"
              onClick={() => window.location.reload()}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>

      <div className="account-card password-card">

        <div className="account-card-heading">
          <i className="fa-solid fa-lock"></i>
          <div>
            <h2>Change Password</h2>
            <p>Update your account password securely</p>
          </div>
        </div>

        <form onSubmit={handlePasswordChange}>

          <div className="account-form-grid">

            <div className="account-field">
              <label>New Password</label>
              <div className="account-input">
                <i className="fa-solid fa-lock"></i>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  minLength="6"
                  required
                />
              </div>
            </div>

            <div className="account-field">
              <label>Confirm New Password</label>
              <div className="account-input">
                <i className="fa-solid fa-shield-halved"></i>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  minLength="6"
                  required
                />
              </div>
            </div>

          </div>

          <div className="account-actions">
            <button type="submit">
              <i className="fa-solid fa-key"></i>
              Update Password
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};

export default MyAccount;
