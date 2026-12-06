
import React from 'react';
import { Link } from 'react-router-dom';
import './Accounts.css';

const Accounts = () => {
    return (
        <div className="accounts-container">

            {/* PAGE HEADING */}

            <div className="accounts-heading">
                <div>
                    <span className="accounts-eyebrow">
                        GOLDCRAFT MANAGEMENT
                    </span>

                    <h1>Accounts</h1>

                    <p>
                        Manage your customers and suppliers in one place.
                    </p>
                </div>

                <div className="accounts-heading-icon">
                    ₹
                </div>
            </div>

            {/* ACCOUNT CARDS */}

            <div className="accounts-cards-container">

                {/* CUSTOMER CARD */}

                <div className="accounts-card customer-card">

                    <div className="accounts-card-icon">
                        ♙
                    </div>

                    <span className="accounts-card-label">
                        CUSTOMER MANAGEMENT
                    </span>

                    <h2>Customer List</h2>

                    <p>
                        View and manage customer details and
                        maintain your customer records.
                    </p>

                    <Link
                        to="/dashboard/accounts/customer-list"
                        className="accounts-card-link"
                    >
                        View Customers <span>→</span>
                    </Link>

                </div>

                {/* SUPPLIER CARD */}

                <div className="accounts-card supplier-card">

                    <div className="accounts-card-icon">
                        ♧
                    </div>

                    <span className="accounts-card-label">
                        SUPPLIER MANAGEMENT
                    </span>

                    <h2>Supplier List</h2>

                    <p>
                        View and manage supplier information
                        and maintain your supplier records.
                    </p>

                    <Link
                        to="/dashboard/accounts/supplier-list"
                        className="accounts-card-link"
                    >
                        View Suppliers <span>→</span>
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default Accounts;
