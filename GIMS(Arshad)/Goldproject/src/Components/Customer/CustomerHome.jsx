
import React from "react";
import { useNavigate } from "react-router-dom";
import "./CustomerHome.css";

const CustomerHome = () => {
  const navigate = useNavigate();

  return (
    <div className="customer-home">

      <div className="home-welcome-banner">
        <div className="welcome-content">
          <span className="welcome-tag">✦ WELCOME TO GOLDCRAFT</span>
          <h1>Discover the Elegance of Gold</h1>
          <p>
            Manage your gold purchases, explore exclusive
            collections and track your transactions in one place.
          </p>

          <button onClick={() => navigate("/customer/products")}>
            Explore Products <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div className="welcome-decoration">
          <i className="fa-solid fa-gem"></i>
          <span>✦</span>
        </div>
      </div>

      <div className="home-section-heading">
        <div>
          <span>YOUR ACCOUNT</span>
          <h2>My Dashboard</h2>
        </div>
        <span className="dashboard-date">
          <i className="fa-regular fa-calendar"></i> Customer Portal
        </span>
      </div>

      <div className="customer-dashboard-cards">

        <div
          className="dashboard-card"
          onClick={() => navigate("/customer/products")}
        >
          <div className="dashboard-card-icon">
            <i className="fa-solid fa-gem"></i>
          </div>
          <span className="dashboard-card-label">EXPLORE</span>
          <h3>Our Products</h3>
          <p>Discover our gold collections and products.</p>
          <div className="dashboard-card-link">
            View Products <i className="fa-solid fa-arrow-right"></i>
          </div>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/customer/transactions")}
        >
          <div className="dashboard-card-icon">
            <i className="fa-solid fa-receipt"></i>
          </div>
          <span className="dashboard-card-label">YOUR HISTORY</span>
          <h3>My Transactions</h3>
          <p>Keep track of your purchase history.</p>
          <div className="dashboard-card-link">
            View Transactions <i className="fa-solid fa-arrow-right"></i>
          </div>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/customer/account")}
        >
          <div className="dashboard-card-icon">
            <i className="fa-solid fa-user"></i>
          </div>
          <span className="dashboard-card-label">PERSONAL DETAILS</span>
          <h3>My Account</h3>
          <p>View your account information and details.</p>
          <div className="dashboard-card-link">
            View Account <i className="fa-solid fa-arrow-right"></i>
          </div>
        </div>

      </div>

      <div className="home-bottom-banner">
        <div>
          <span>THE GOLDCRAFT EXPERIENCE</span>
          <h3>Elegance. Trust. Excellence.</h3>
          <p>Your trusted destination for managing gold purchases.</p>
        </div>
        <div className="bottom-gold-icon">✦</div>
      </div>

    </div>
  );
};

export default CustomerHome;
