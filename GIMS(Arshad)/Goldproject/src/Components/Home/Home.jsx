
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {

  const cards = [
    {
      icon: 'fa-user',
      title: 'Profile',
      description: 'View and update your business profile details.',
      link: '/dashboard/profile',
      button: 'View Profile'
    },
    {
      icon: 'fa-percent',
      title: 'GST Settings',
      description: 'Manage GST tax rates and configurations.',
      link: '/dashboard/add-gst',
      button: 'Manage GST'
    },
    {
      icon: 'fa-coins',
      title: 'Commission',
      description: 'Manage your gold transaction commission rates.',
      link: '/dashboard/commission',
      button: 'View Commission'
    },
    {
      icon: 'fa-chart-line',
      title: 'Gold Rates',
      description: 'Check and manage current gold rates.',
      link: '/dashboard/gold-rated',
      button: 'Check Rates'
    }
  ];

  return (
    <div className="home-container">

      {/* Background Gold Particles */}
      <div className="gold-particles" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Welcome Section */}
      <div className="welcome-section">

        <div className="welcome-content">
          <span className="welcome-label">
            ✦ WELCOME TO GOLDCRAFT
          </span>

          <h1>
            Welcome to Your <span>Gold World</span>
          </h1>

          <p>
            Manage your gold business operations, inventory
            and transactions with ease.
          </p>

          <Link to="/dashboard/inventory" className="explore-button">
            Explore Inventory
            <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>

        {/* Animated Gold Illustration */}
        <div className="gold-illustration" aria-hidden="true">

          <div className="floating-coin coin-one">
            <i className="fa-solid fa-coins"></i>
          </div>

          <div className="floating-coin coin-two">
            <i className="fa-solid fa-coins"></i>
          </div>

          <div className="floating-coin coin-three">
            <i className="fa-solid fa-coins"></i>
          </div>

          <div className="main-gold-icon">
            <i className="fa-solid fa-gem"></i>
          </div>

          <div className="gold-glow"></div>
        </div>

      </div>

      {/* Heading */}
      <div className="dashboard-heading">
        <span className="section-label">YOUR BUSINESS</span>
        <h2>Business Management</h2>
        <span>Manage your business settings in one place.</span>
      </div>

      {/* Management Cards */}
      <div className="cards-container">

        {cards.map((card, index) => (
          <div
            className="gold-card"
            key={card.title}
            style={{ animationDelay: `${index * 0.15}s` }}
          >

            <div className="card-top">
              <div className="card-icon">
                <i className={`fa-solid ${card.icon}`}></i>
              </div>

              <span className="card-number">
                0{index + 1}
              </span>
            </div>

            <h3>{card.title}</h3>

            <p>{card.description}</p>

            <Link to={card.link} className="card-link">
              {card.button}
              <i className="fa-solid fa-arrow-right"></i>
            </Link>

          </div>
        ))}

      </div>

      {/* Gold Business Banner */}
      <div className="gold-banner">
        <div>
          <span className="welcome-label">GOLDCRAFT EXPERIENCE</span>
          <h2>Manage Gold. Manage Business.</h2>
          <p>
            A smarter way to manage your gold business.
          </p>
        </div>

        <div className="banner-icon" aria-hidden="true">
          <i className="fa-solid fa-crown"></i>
        </div>
      </div>

      {/* Footer */}
      <div className="home-footer">
        <i className="fa-solid fa-shield-halved"></i>
        Goldcraft Gold Management System
        <span>© 2026 All Rights Reserved</span>
      </div>

    </div>
  );
};

export default Home;
