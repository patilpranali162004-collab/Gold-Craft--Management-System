
import React, { useEffect, useState } from "react";
import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import { auth } from "../../firebase";
import "./CustomerLayout.css";

const CustomerLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [introPhase, setIntroPhase] = useState("hidden");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  // Customer Welcome Animation
  useEffect(() => {
    if (!location.state?.showWelcome) return;

    setIntroPhase("closed");

    const openTimer = setTimeout(() => {
      setIntroPhase("opening");
    }, 400);

    const welcomeTimer = setTimeout(() => {
      setIntroPhase("welcome");
    }, 1800);

    const hideTimer = setTimeout(() => {
      setIntroPhase("hidden");

      navigate(location.pathname, {
        replace: true,
        state: null
      });
    }, 3800);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(welcomeTimer);
      clearTimeout(hideTimer);
    };
  }, [location.key, location.state, location.pathname, navigate]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/customer");
    }
  };

  // Customer Logout with Thank You Animation
  const handleLogout = () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setIntroPhase("farewell");

    setTimeout(async () => {
      try {
        await signOut(auth);
        navigate("/login", { replace: true });
      } catch (error) {
        console.error("Logout error:", error);
        setIsLoggingOut(false);
        setIntroPhase("hidden");
        alert("Unable to logout. Please try again.");
      }
    }, 2800);
  };

  const userName =
    user?.displayName ||
    user?.email?.split("@")[0] ||
    "Customer";

  const userEmail = user?.email || "";

  return (
    <div className="customer-layout">

      <aside className="customer-sidebar">

        <div className="customer-brand">
          <div className="customer-brand-icon">✦</div>
          <h2>GOLDCRAFT</h2>
          <p>GOLD MANAGEMENT SYSTEM</p>
          <div className="customer-brand-line"></div>
          <span>CUSTOMER PORTAL</span>
        </div>

        <div className="customer-menu-label">MENU</div>

        <nav className="customer-navigation">

          <NavLink to="/customer" end>
            <i className="fa-solid fa-house"></i>
            <span>Dashboard</span>
            <i className="fa-solid fa-chevron-right menu-arrow"></i>
          </NavLink>

          <NavLink to="/customer/products">
            <i className="fa-solid fa-gem"></i>
            <span>Products</span>
            <i className="fa-solid fa-chevron-right menu-arrow"></i>
          </NavLink>

          <NavLink to="/customer/transactions">
            <i className="fa-solid fa-receipt"></i>
            <span>My Transactions</span>
            <i className="fa-solid fa-chevron-right menu-arrow"></i>
          </NavLink>

          <NavLink to="/customer/account">
            <i className="fa-solid fa-user"></i>
            <span>My Account</span>
            <i className="fa-solid fa-chevron-right menu-arrow"></i>
          </NavLink>

        </nav>

        <div className="customer-sidebar-bottom">
          <div className="customer-sidebar-decoration">✧</div>
          <p>Experience the elegance of gold.</p>

          <button
            className="customer-logout"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>{isLoggingOut ? "Logging Out..." : "Logout"}</span>
          </button>
        </div>

      </aside>

      <main className="customer-main">

        <header className="customer-header">

          <div className="customer-header-left">

            <button
              className="customer-back-button"
              onClick={handleBack}
              title="Go Back"
            >
              <i className="fa-solid fa-arrow-left"></i>
              <span>Back</span>
            </button>

            <div>
              <span className="customer-header-subtitle">
                GOLDCRAFT / CUSTOMER
              </span>
              <h3>Customer Portal</h3>
            </div>

          </div>

          <div className="customer-header-right">

            <div className="customer-profile-icon">
              <i className="fa-solid fa-user"></i>
            </div>

            <div className="customer-profile-text">
              <strong>{userName}</strong>
              <span>{userEmail || "Customer Account"}</span>
            </div>

          </div>

        </header>

        <section className="customer-content">
          <Outlet />
        </section>

        <footer className="customer-footer">
          <span>© {new Date().getFullYear()} GOLDCRAFT</span>
          <span>Crafted with elegance ✦</span>
        </footer>

      </main>

      {/* CUSTOMER ONLY CURTAIN ANIMATION */}
      {introPhase !== "hidden" && (
        <div className={`welcome-intro ${introPhase}`}>

          <div className="curtain curtain-left"></div>
          <div className="curtain curtain-right"></div>

          <div className="welcome-intro-content">

            <div className="welcome-star">✦</div>

            {introPhase === "farewell" ? (
              <>
                <p>YOUR VISIT MEANS A LOT TO US</p>
                <h1>THANK YOU</h1>
                <h2>GOLDCRAFT</h2>
                <div className="welcome-gold-divider">
                  <span></span>✧<span></span>
                </div>
                <h3>Thank You for Visiting!</h3>
              </>
            ) : (
              <>
                <p>THE ROYAL EXPERIENCE BEGINS</p>
                <h1>WELCOME TO</h1>
                <h2>GOLDCRAFT</h2>
                <div className="welcome-gold-divider">
                  <span></span>✧<span></span>
                </div>
                <h3>Where Elegance Meets Excellence</h3>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default CustomerLayout;
