
import React, { useEffect, useState } from 'react';
import './CustomerList.css';
import { database } from "../../../firebase";
import { ref, onValue } from "firebase/database";

function CustomerList() {
    const [consumers, setConsumers] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let adminCustomers = [];
        let registeredCustomers = [];

        let adminLoaded = false;
        let usersLoaded = false;

        const updateCustomers = () => {
            if (!adminLoaded || !usersLoaded) return;

            // Combine both customer lists
            const combinedCustomers = [
                ...adminCustomers,
                ...registeredCustomers
            ];

            // Remove duplicate customers using Email or Phone
            const uniqueCustomers = [];

            const seenEmails = new Set();
            const seenPhones = new Set();

            combinedCustomers.forEach((customer) => {
                const email = String(customer.Email || '')
                    .trim()
                    .toLowerCase();

                const phone = String(customer.Phone || '')
                    .replace(/\D/g, '');

                const duplicate =
                    (email && seenEmails.has(email)) ||
                    (phone && seenPhones.has(phone));

                if (!duplicate) {
                    uniqueCustomers.push(customer);

                    if (email) seenEmails.add(email);
                    if (phone) seenPhones.add(phone);
                }
            });

            setConsumers(uniqueCustomers);
            setLoading(false);
        };

        // 1. Admin Added Customers
        const consumerRef = ref(database, "Admin/Consumer");

        const unsubscribeAdmin = onValue(
            consumerRef,
            (snapshot) => {
                const data = snapshot.val();

                adminCustomers = data
                    ? Object.keys(data).map((id) => ({
                        id: `admin_${id}`,
                        source: 'Admin Added',
                        Name: data[id].Name || '',
                        Email: data[id].Email || '',
                        Phone: data[id].Phone || '',
                        City: data[id].City || '',
                        State: data[id].State || ''
                    }))
                    : [];

                adminLoaded = true;
                updateCustomers();
            },
            (err) => {
                console.error("Admin customers error:", err);
                setError("Unable to load admin customers.");
                setLoading(false);
            }
        );

        // 2. Self Registered Customers
        const usersRef = ref(database, "Users");

        const unsubscribeUsers = onValue(
            usersRef,
            (snapshot) => {
                const data = snapshot.val();

                registeredCustomers = data
                    ? Object.keys(data)
                        .filter((uid) =>
                            String(data[uid]?.role || '').toLowerCase() === 'customer'
                        )
                        .map((uid) => ({
                            id: `registered_${uid}`,
                            source: 'Registered',
                            Name: data[uid].username || '',
                            Email: data[uid].email || '',
                            Phone: data[uid].phone || '',
                            City: data[uid].city || '',
                            State: data[uid].state || ''
                        }))
                    : [];

                usersLoaded = true;
                updateCustomers();
            },
            (err) => {
                console.error("Registered customers error:", err);
                setError("Unable to load registered customers.");
                setLoading(false);
            }
        );

        return () => {
            unsubscribeAdmin();
            unsubscribeUsers();
        };
    }, []);

    const filteredConsumers = consumers.filter((consumer) => {
        const searchText = search.toLowerCase();

        return (
            String(consumer.Name || '').toLowerCase().includes(searchText) ||
            String(consumer.Email || '').toLowerCase().includes(searchText) ||
            String(consumer.Phone || '').toLowerCase().includes(searchText) ||
            String(consumer.City || '').toLowerCase().includes(searchText) ||
            String(consumer.State || '').toLowerCase().includes(searchText)
        );
    });

    return (
        <div className="consumer-list-container">

            <div className="consumer-page-heading">
                <div>
                    <span className="consumer-eyebrow">
                        GOLDCRAFT MANAGEMENT
                    </span>
                    <h1>Customer List</h1>
                    <p>View and manage all your registered customers.</p>
                </div>

                <div className="consumer-heading-icon">♙</div>
            </div>

            <div className="consumer-summary">
                <div>
                    <span>Total Customers</span>
                    <h2>{consumers.length}</h2>
                </div>
                <div className="consumer-summary-icon">♙</div>
            </div>

            <div className="consumer-table-card">

                <div className="consumer-table-header">
                    <div>
                        <h2>Customer Details</h2>
                        <p>Complete customer information</p>
                    </div>

                    <input
                        type="text"
                        className="consumer-search"
                        placeholder="Search customers..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {loading ? (
                    <div className="consumer-message">
                        Loading customers...
                    </div>
                ) : error ? (
                    <div className="consumer-message consumer-error">
                        {error}
                    </div>
                ) : (
                    <div className="consumer-table-wrapper">
                        <table className="consumer-table">
                            <thead>
                                <tr>
                                    <th>S/N</th>
                                    <th>Customer Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>City</th>
                                    <th>State</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredConsumers.length > 0 ? (
                                    filteredConsumers.map((consumer, index) => (
                                        <tr key={consumer.id}>
                                            <td>{index + 1}</td>
                                            <td className="consumer-name">
                                                {consumer.Name || '-'}
                                            </td>
                                            <td>{consumer.Email || '-'}</td>
                                            <td>{consumer.Phone || '-'}</td>
                                            <td>{consumer.City || '-'}</td>
                                            <td>{consumer.State || '-'}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="consumer-empty">
                                            {consumers.length === 0
                                                ? 'No customers found in database.'
                                                : 'No matching customers found.'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="consumer-table-footer">
                    Showing {filteredConsumers.length} of {consumers.length} customers
                </div>

            </div>
        </div>
    );
}

export default CustomerList;
