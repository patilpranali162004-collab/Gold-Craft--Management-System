
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';
import GoldImage from '../../assets/gold.png';
import './Dashboard.css';

const Dashboard = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const currentUser = auth.currentUser;

  const userEmail = currentUser?.email || 'User';

  const userName =
    localStorage.getItem('username') ||
    currentUser?.displayName ||
    userEmail.split('@')[0];

  const profilePhoto = localStorage.getItem('profilePhoto');

  useEffect(() => {
    setIsMenuActive(false);
    setIsProfileOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsMenuActive(prev => !prev);
  };

  useEffect(() => {
    document.body.style.overflow = isMenuActive ? 'hidden' : 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuActive]);

  // BACK BUTTON FUNCTION
  const handleBack = () => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/dashboard');
    }
  };

  // LOGOUT FUNCTION
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsProfileOpen(false);
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      alert('Unable to logout. Please try again.');
    }
  };

  const modules = [
  { icon: 'fa-house', label: 'Home', path: '/dashboard/home' },
  { icon: 'fa-user-tie', label: 'Master Entry', path: '/dashboard/connections' },
  { icon: 'fa-warehouse', label: 'Inventory', path: '/dashboard/inventory' },
  { icon: 'fa-business-time', label: 'Accounts', path: '/dashboard/accounts' },
  { icon: 'fa-coins', label: 'Gold Rates', path: '/dashboard/gold-rated' },
  { icon: 'fa-chart-line', label: 'Reports', path: '/dashboard/reports' },
];

  return (
    <div className="main-container">

      {/* SIDEBAR */}

      <div className={`dash-container ${isMenuActive ? 'active' : ''}`}>

        <div className="top-contain">
          <Link to="/dashboard" onClick={() => setIsMenuActive(false)}>
            <img src={GoldImage} alt="Goldcraft Logo" />
          </Link>

          <div>
            <h2>GOLDCRAFT</h2>
            <span>GOLD MANAGEMENT SYSTEM</span>
          </div>
        </div>

        <hr />

        <p className="sidebar-heading">MAIN MENU</p>

        <div className="modules-container">
          {modules.map((module) => (
            <div
              className={`module ${
                location.pathname === module.path ? 'selected' : ''
              }`}
              key={module.path}
            >
              <i className={`fa-solid ${module.icon}`}></i>

              <Link
                to={module.path}
                onClick={() => setIsMenuActive(false)}
              >
                {module.label}
              </Link>
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <hr />
          <p>© 2026 GOLDCRAFT</p>
          <span>Premium Gold Management</span>
          <span>All Rights Reserved</span>
        </div>

      </div>

      {/* PROFILE ICON */}

      <div className="goldcraft-profile-area">

        <button
          type="button"
          className="goldcraft-profile-button"
          onClick={() => setIsProfileOpen(prev => !prev)}
          aria-label="Open profile menu"
        >
          {profilePhoto ? (
            <img
              src={profilePhoto}
              alt="Profile"
              className="dashboard-profile-image"
            />
          ) : (
            <i className="fa-solid fa-user"></i>
          )}
        </button>

        {isProfileOpen && (
          <div className="goldcraft-profile-dropdown">

            <div className="profile-user-info">

              <div className="profile-avatar">
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt="Profile"
                    className="dashboard-profile-image"
                  />
                ) : (
                  <i className="fa-solid fa-user"></i>
                )}
              </div>

              <div className="profile-user-details">
                <h4>{userName}</h4>
                <p>{userEmail}</p>
              </div>

            </div>

            <hr />

            {/* MY ACCOUNT */}

            <Link
              to="/dashboard/my-account"
              className="profile-dropdown-item"
              onClick={() => setIsProfileOpen(false)}
            >
              <i className="fa-solid fa-user-pen"></i>
              My Account
            </Link>

            {/* LOGOUT */}

            <button
              type="button"
              className="profile-dropdown-item logout-item"
              onClick={handleLogout}
            >
              <i className="fa-solid fa-right-from-bracket"></i>
              Logout
            </button>

          </div>
        )}

      </div>

      {/* COMMON BACK BUTTON */}

      {location.pathname !== '/dashboard' && (
        <button
          type="button"
          className="global-back-button"
          onClick={handleBack}
          title="Go to previous page"
          aria-label="Go back"
        >
          <i className="fa-solid fa-arrow-left"></i>
          <span>Back</span>
        </button>
      )}

      {/* MOBILE MENU BUTTON */}

      <button
        type="button"
        className={`menu-toggle ${isMenuActive ? 'active' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <div className="hamburger"></div>
      </button>

    </div>
  );
};

export default Dashboard;
