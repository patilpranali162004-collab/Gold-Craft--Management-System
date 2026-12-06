
import React, { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { onValue, ref } from "firebase/database";
import { auth, database } from "../../firebase";
import "./CustomerTransactions.css";

const CustomerTransactions = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let unsubscribeOrders = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (unsubscribeOrders) {
        unsubscribeOrders();
        unsubscribeOrders = null;
      }

      if (!user) {
        setOrders([]);
        setLoading(false);
        setError("Please login to view your orders.");
        return;
      }

      setLoading(true);
      setError("");

      const ordersRef = ref(
        database,
        `CustomerOrders/${user.uid}`
      );

      unsubscribeOrders = onValue(
        ordersRef,
        (snapshot) => {
          const data = snapshot.val();

          if (!data) {
            setOrders([]);
          } else {
            const orderList = Object.entries(data).map(
              ([id, order]) => ({
                id,
                ...order
              })
            );

            orderList.sort(
              (a, b) =>
                new Date(b.createdAt || 0) -
                new Date(a.createdAt || 0)
            );

            setOrders(orderList);
          }

          setLoading(false);
        },
        (firebaseError) => {
          console.error("Orders loading error:", firebaseError);
          setError("Unable to load your orders. Please try again.");
          setLoading(false);
        }
      );
    });

    return () => {
      unsubscribeAuth();

      if (unsubscribeOrders) {
        unsubscribeOrders();
      }
    };
  }, []);

  const formatPrice = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    });
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getStatusClass = (status) => {
    const value = (status || "Pending").toLowerCase();

    if (value === "approved") return "approved";
    if (value === "rejected") return "rejected";

    return "pending";
  };

  const totalAmount = orders.reduce(
    (total, order) =>
      total + Number(order.estimatedTotal || 0),
    0
  );

  if (loading) {
    return (
      <div className="customer-transactions">
        <div className="customer-empty-state">
          Loading your transactions...
        </div>
      </div>
    );
  }

  return (
    <div className="customer-transactions">

      <div className="transactions-header">
        <div>
          <span className="transactions-subtitle">
            ✦ GOLDCRAFT CUSTOMER ACCOUNT
          </span>
          <h2>My Transactions</h2>
          <p>
            View and track all your submitted jewellery orders.
          </p>
        </div>
      </div>

      {error && (
        <div className="transaction-error">
          {error}
        </div>
      )}

      {!error && (
        <>
          <div className="transaction-summary">
            <div className="transaction-summary-card">
              <span>Total Orders</span>
              <h3>{orders.length}</h3>
            </div>

            <div className="transaction-summary-card">
              <span>Pending Orders</span>
              <h3>
                {
                  orders.filter(
                    (order) =>
                      (order.status || "Pending").toLowerCase() ===
                      "pending"
                  ).length
                }
              </h3>
            </div>

            <div className="transaction-summary-card">
              <span>Estimated Total</span>
              <h3>{formatPrice(totalAmount)}</h3>
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="customer-empty-state">
              <div className="empty-icon">✦</div>
              <h3>No Orders Yet</h3>
              <p>
                You have not placed any jewellery orders yet.
                Visit Products, select your favourite jewellery
                and click BUY NOW.
              </p>
            </div>
          ) : (
            <div className="transaction-orders">
              {orders.map((order) => (
                <div className="transaction-order-card" key={order.id}>

                  <div className="transaction-order-top">
                    <div>
                      <span className="order-label">
                        ORDER ID
                      </span>
                      <strong>
                        {order.orderId || order.id}
                      </strong>
                    </div>

                    <span
                      className={`order-status ${getStatusClass(
                        order.status
                      )}`}
                    >
                      {order.status || "Pending"}
                    </span>
                  </div>

                  <div className="transaction-product-info">
                    <div>
                      <h3>{order.productName || "Jewellery Product"}</h3>
                      <p>
                        {order.category || "Jewellery"} ·{" "}
                        {order.purity || "Gold"}
                      </p>
                    </div>
                  </div>

                  <div className="transaction-order-details">
                    <div>
                      <span>Quantity</span>
                      <strong>
                        {order.quantity || 1} Piece(s)
                      </strong>
                    </div>

                    <div>
                      <span>Weight</span>
                      <strong>
                        {order.productWeight || "N/A"}
                      </strong>
                    </div>

                    <div>
                      <span>Estimated Unit Price</span>
                      <strong>
                        {formatPrice(order.estimatedUnitPrice)}
                      </strong>
                    </div>

                    <div>
                      <span>Estimated Total</span>
                      <strong>
                        {formatPrice(order.estimatedTotal)}
                      </strong>
                    </div>
                  </div>

                  <div className="transaction-order-footer">
                    <span>
                      Ordered on: {formatDate(order.createdAt)}
                    </span>
                    <span>
                      Awaiting Admin confirmation
                    </span>
                  </div>

                </div>
              ))}
            </div>
          )}
        </>
      )}

    </div>
  );
};

export default CustomerTransactions;
