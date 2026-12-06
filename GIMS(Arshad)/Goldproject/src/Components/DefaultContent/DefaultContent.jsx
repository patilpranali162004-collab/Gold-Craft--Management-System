
import React from "react";
import "./DefaultContent.css";

const DefaultContent = () => {
    return (
        <div className="welcome-page">

            {/* HERO SECTION */}

            <div className="welcome-hero">

                <div className="welcome-content">

                    <span className="welcome-tag">
                        ✦ GOLDCRAFT MANAGEMENT SYSTEM
                    </span>

                    <h1>
                        Welcome to Your
                        <span> Gold Management </span>
                        World
                    </h1>

                    <p>
                        Track your gold inventory and sales with ease
                        using our efficient and reliable management system.
                    </p>

                    <div className="welcome-buttons">

                        <a
                            href="/dashboard/inventory"
                            className="welcome-primary-btn"
                        >
                            Explore Inventory <span>→</span>
                        </a>

                        <a
                            href="/dashboard/reports"
                            className="welcome-secondary-btn"
                        >
                            View Reports
                        </a>

                    </div>
                </div>

                {/* GOLD VISUAL */}

                <div className="welcome-visual">

                    <div className="welcome-circle circle-one"></div>
                    <div className="welcome-circle circle-two"></div>

                    <div className="welcome-gold-symbol">
                        <span>Au</span>
                        <small>PURE GOLD</small>
                    </div>

                    <div className="welcome-floating-card">
                        <span>✦</span>

                        <div>
                            <strong>Gold Inventory</strong>
                            <small>Manage with confidence</small>
                        </div>
                    </div>

                </div>

            </div>

            {/* FEATURE CARDS */}

            <div className="welcome-features">

                <div className="welcome-feature-card">

                    <div className="feature-icon">◇</div>

                    <h3>Inventory Management</h3>

                    <p>
                        Manage gold products, stock and quantities efficiently.
                    </p>

                </div>

                <div className="welcome-feature-card">

                    <div className="feature-icon">₹</div>

                    <h3>Sales Tracking</h3>

                    <p>
                        Keep track of sales transactions and customer details.
                    </p>

                </div>

                <div className="welcome-feature-card">

                    <div className="feature-icon">▤</div>

                    <h3>Reports & Records</h3>

                    <p>
                        Access your business transactions and reports easily.
                    </p>

                </div>

            </div>

            {/* FOOTER */}

            <div className="welcome-bottom">
                <span>✦</span>
                Smart Management. Trusted Records. Better Business.
            </div>

        </div>
    );
};

export default DefaultContent;
