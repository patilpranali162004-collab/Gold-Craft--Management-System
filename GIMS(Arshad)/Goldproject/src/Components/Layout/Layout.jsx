
import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Dashboard from '../Dashboard/Dashboard';
import './Layout.css';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const [introPhase, setIntroPhase] = useState(
    location.state?.showWelcome ? 'closed' : 'hidden'
  );

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  // Royal Welcome Curtain Animation
  useEffect(() => {
    if (!location.state?.showWelcome) return;

    setIntroPhase('closed');

    const openTimer = setTimeout(() => {
      setIntroPhase('opening');
    }, 400);

    const welcomeTimer = setTimeout(() => {
      setIntroPhase('welcome');
    }, 2000);

    const finishTimer = setTimeout(() => {
      setIntroPhase('closing');
    }, 4200);

    const hideTimer = setTimeout(() => {
      setIntroPhase('hidden');

      navigate(location.pathname, {
        replace: true,
        state: null
      });
    }, 5000);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(welcomeTimer);
      clearTimeout(finishTimer);
      clearTimeout(hideTimer);
    };

  }, [location.key, location.state, location.pathname, navigate]);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="layout-container">

      {/* Sidebar */}
      <div className={`dashboard ${isMobileMenuOpen ? 'show' : ''}`}>
        <Dashboard />
      </div>

      {/* Mobile Menu Button */}
      <button
        className="mobile-menu-btn"
        onClick={toggleMobileMenu}
        aria-label="Toggle menu"
      >
        <i
          className={`fa-solid ${
            isMobileMenuOpen ? 'fa-times' : 'fa-bars'
          }`}
        ></i>
      </button>

      {/* Main Page Content */}
      <div className="main-content">
        <Outlet />
      </div>

      {/* Royal Welcome Animation */}
      {introPhase !== 'hidden' && (
        <div className={`welcome-intro ${introPhase}`}>

          <div className="curtain curtain-left"></div>

          <div className="curtain curtain-right"></div>

          <div className="welcome-intro-content">

            <div className="welcome-star">✦</div>

            <p>THE ROYAL EXPERIENCE BEGINS</p>

            <h1>WELCOME TO</h1>

            <h2>GOLDCRAFT</h2>

            <div className="welcome-gold-divider">
              <span></span>
              ✧
              <span></span>
            </div>

            <h3>Where Elegance Meets Excellence</h3>

          </div>
        </div>
      )}

    </div>
  );
};

export default Layout;
