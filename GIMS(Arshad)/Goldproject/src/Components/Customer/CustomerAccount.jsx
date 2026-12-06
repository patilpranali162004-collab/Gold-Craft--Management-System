
import React, { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebase";

const CustomerAccount = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div className="customer-account">Loading account information...</div>;
  }

  if (!user) {
    return <div className="customer-account">Please login to view your account.</div>;
  }

  const customerName =
    user.displayName || user.email?.split("@")[0] || "Customer";

  return (
    <div className="customer-account">

      <div className="account-page-heading">
        <span>GOLDCRAFT / CUSTOMER / ACCOUNT</span>
        <h2>My Account</h2>
        <p>View your personal account information.</p>
      </div>

      <div className="customer-account-card">

        <div className="customer-account-top">
          <div className="customer-account-icon">
            <i className="fa-solid fa-user"></i>
          </div>

          <div>
            <h3>{customerName}</h3>
            <span className="account-status">
              <i className="fa-solid fa-circle-check"></i>
              Customer Account
            </span>
          </div>
        </div>

        <div className="customer-account-details">
          <h3>Personal Information</h3>

          <div className="account-detail">
            <strong>Customer Name</strong>
            <span>{customerName}</span>
          </div>

          <div className="account-detail">
            <strong>Email Address</strong>
            <span>{user.email || "Not available"}</span>
          </div>

          <div className="account-detail">
            <strong>Account UID</strong>
            <span className="account-uid">{user.uid}</span>
          </div>

          <div className="account-detail">
            <strong>Email Verification</strong>
            <span>{user.emailVerified ? "Verified" : "Not Verified"}</span>
          </div>

          <div className="account-detail">
            <strong>Account Created</strong>
            <span>
              {user.metadata?.creationTime
                ? new Date(user.metadata.creationTime).toLocaleDateString("en-IN")
                : "Not available"}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CustomerAccount;
