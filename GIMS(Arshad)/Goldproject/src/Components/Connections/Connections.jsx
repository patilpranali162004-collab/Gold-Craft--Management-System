
import React, { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { database } from "../../firebase";
import { ref, onValue } from "firebase/database";
import './Connections.css';

const Connections = () => {
    const [consumerCount, setConsumerCount] = useState(0);
    const [supplierCount, setSupplierCount] = useState(0);

    useEffect(() => {
        const consumersRef = ref(database, 'Admin/Consumer');
        const suppliersRef = ref(database, 'Admin/Supplier');

        const unsubscribeConsumers = onValue(
            consumersRef,
            (snapshot) => {
                const consumers = snapshot.val();
                setConsumerCount(
                    consumers ? Object.keys(consumers).length : 0
                );
            },
            (error) => console.error("Consumer loading error:", error)
        );

        const unsubscribeSuppliers = onValue(
            suppliersRef,
            (snapshot) => {
                const suppliers = snapshot.val();
                setSupplierCount(
                    suppliers ? Object.keys(suppliers).length : 0
                );
            },
            (error) => console.error("Supplier loading error:", error)
        );

        return () => {
            unsubscribeConsumers();
            unsubscribeSuppliers();
        };
    }, []);

    return (
        <div className="connections-container">

            <div className="connections-heading">
                <div>
                    <p className="connections-eyebrow">
                        GOLDCRAFT MANAGEMENT
                    </p>

                    <h1>Master Entry</h1>

                    <p className="connections-subtitle">
                        Manage your customers and suppliers in one place
                    </p>
                </div>

                <div className="connections-heading-icon">♛</div>
            </div>

            <div className="connections-stats-box">

                <div className="connections-section-heading">
                    <h2>Client Statistics</h2>
                    <p>Your business connection overview</p>
                </div>

                <div className="connections-stats-grid">

                    <div className="connections-stat-item">
                        <div className="connections-stat-icon">♙</div>

                        <div>
                            <span className="connections-stat-label">
                                Total Consumers
                            </span>

                            <span className="connections-stat-value">
                                {consumerCount}
                            </span>
                        </div>
                    </div>

                    <div className="connections-stat-item">
                        <div className="connections-stat-icon">♧</div>

                        <div>
                            <span className="connections-stat-label">
                                Total Suppliers
                            </span>

                            <span className="connections-stat-value">
                                {supplierCount}
                            </span>
                        </div>
                    </div>

                </div>
            </div>

            <div className="connections-action-heading">
                <h2>Manage Connections</h2>
                <p>Choose an action to continue</p>
            </div>

            <div className="connections-action-cards">

                <div className="connections-action-card">
                    <div className="connections-card-icon">♙</div>

                    <h2>Add Consumer</h2>

                    <p>
                        Register a new consumer and manage customer
                        information in your Goldcraft system.
                    </p>

                    <Link
                        to="/dashboard/connections/add-consumer"
                        className="connections-card-link"
                    >
                        Add Consumer <span>→</span>
                    </Link>
                </div>

                <div className="connections-action-card">
                    <div className="connections-card-icon">♧</div>

                    <h2>Add Supplier</h2>

                    <p>
                        Register a new supplier and maintain your
                        business supplier information.
                    </p>

                    <Link
                        to="/dashboard/connections/add-supplier"
                        className="connections-card-link"
                    >
                        Add Supplier <span>→</span>
                    </Link>
                </div>

            </div>

            <div className="connections-outlet">
                <Outlet />
            </div>

        </div>
    );
};

export default Connections;
