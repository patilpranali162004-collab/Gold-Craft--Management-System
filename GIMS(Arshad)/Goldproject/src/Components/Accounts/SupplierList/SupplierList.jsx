
import React, { useEffect, useState } from 'react';
import './SupplierList.css';
import { database } from "../../../firebase";
import { ref, onValue } from "firebase/database";

function SupplierList() {
    const [suppliers, setSuppliers] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const supplierRef = ref(database, "Admin/Supplier");

        const unsubscribe = onValue(
            supplierRef,
            (snapshot) => {
                const supplierData = snapshot.val();

                if (supplierData) {
                    const supplierList = Object.keys(supplierData).map((supplierId) => ({
                        id: supplierId,
                        ...supplierData[supplierId]
                    }));

                    setSuppliers(supplierList);
                } else {
                    setSuppliers([]);
                }

                setLoading(false);
                setError('');
            },
            (err) => {
                console.error("Supplier loading error:", err);
                setError("Unable to load supplier data.");
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const filteredSuppliers = suppliers.filter((supplier) => {
        const searchText = search.toLowerCase();

        return (
            String(supplier.Name || '').toLowerCase().includes(searchText) ||
            String(supplier.Email || '').toLowerCase().includes(searchText) ||
            String(supplier.Phone || '').toLowerCase().includes(searchText) ||
            String(supplier.City || '').toLowerCase().includes(searchText) ||
            String(supplier.State || '').toLowerCase().includes(searchText)
        );
    });

    return (
        <div className="supplier-list-container">

            <div className="supplier-page-heading">
                <div>
                    <p className="supplier-eyebrow">GOLDCRAFT MANAGEMENT</p>
                    <h1>Supplier Management</h1>
                    <p className="supplier-subtitle">
                        Manage and view all your gold suppliers
                    </p>
                </div>

                <div className="supplier-heading-icon">♛</div>
            </div>

            <div className="supplier-summary">
                <div className="supplier-summary-icon">♙</div>
                <div>
                    <p>Total Suppliers</p>
                    <h2>{suppliers.length}</h2>
                </div>
            </div>

            <div className="supplier-table-card">

                <div className="supplier-table-header">
                    <div>
                        <h3>Supplier Directory</h3>
                        <p>Complete supplier information</p>
                    </div>

                    <input
                        type="text"
                        className="supplier-search"
                        placeholder="Search suppliers..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {loading ? (
                    <div className="supplier-message">
                        Loading suppliers...
                    </div>
                ) : error ? (
                    <div className="supplier-error">{error}</div>
                ) : (
                    <div className="supplier-table-wrapper">
                        <table className="supplier-table">
                            <thead>
                                <tr>
                                    <th>S/N</th>
                                    <th>Supplier Name</th>
                                    <th>Email Address</th>
                                    <th>Phone Number</th>
                                    <th>City</th>
                                    <th>State</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredSuppliers.length > 0 ? (
                                    filteredSuppliers.map((supplier, index) => (
                                        <tr key={supplier.id}>
                                            <td>{index + 1}</td>
                                            <td className="supplier-name">
                                                {supplier.Name || '-'}
                                            </td>
                                            <td>{supplier.Email || '-'}</td>
                                            <td>{supplier.Phone || '-'}</td>
                                            <td>{supplier.City || '-'}</td>
                                            <td>{supplier.State || '-'}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="supplier-empty">
                                            {search
                                                ? "No matching suppliers found."
                                                : "No suppliers available."}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="supplier-table-footer">
                    Showing {filteredSuppliers.length} of {suppliers.length} suppliers
                </div>

            </div>
        </div>
    );
}

export default SupplierList;
