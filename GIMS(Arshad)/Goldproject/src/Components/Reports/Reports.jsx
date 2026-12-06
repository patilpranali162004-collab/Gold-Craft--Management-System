
import React, { useEffect, useState } from 'react';
import { database } from "../../firebase";
import { ref, update, onValue } from "firebase/database";
import { useNavigate } from 'react-router-dom';
import './Reports.css';

function Reports() {
    const [tdata, setTData] = useState([]);
    const [sortOption, setSortOption] = useState('date');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const tRef = ref(database, "Admin/Transaction");

        const unsubscribe = onValue(
            tRef,
            (snapshot) => {
                const tsData = snapshot.val();

                if (tsData) {
                    const tList = Object.keys(tsData).map((tId) => {
                        const transactionData = tsData[tId];

                        return {
                            ...transactionData,
                            id: tId,
                            price: Number(transactionData.price) || 0,
                            quantity: Number(transactionData.quantity) || 0
                        };
                    });

                    setTData(tList);
                } else {
                    setTData([]);
                }

                setLoading(false);
                setError('');
            },
            (err) => {
                console.error("Transaction loading error:", err);
                setError("Unable to load transaction reports.");
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const filterDataByDate = (data) => {
        if (!startDate && !endDate) return data;

        return data.filter((item) => {
            const itemDate = new Date(item.timestamp);

            if (Number.isNaN(itemDate.getTime())) return false;

            const dateOnly = itemDate.toISOString().slice(0, 10);

            if (startDate && dateOnly < startDate) return false;
            if (endDate && dateOnly > endDate) return false;

            return true;
        });
    };

    const sortData = (data) => {
        const sorted = [...data];

        switch (sortOption) {
            case 'date':
                return sorted.sort(
                    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
                );

            case 'priceHigh':
                return sorted.sort((a, b) => b.price - a.price);

            case 'priceLow':
                return sorted.sort((a, b) => a.price - b.price);

            case 'quantityHigh':
                return sorted.sort((a, b) => b.quantity - a.quantity);

            case 'quantityLow':
                return sorted.sort((a, b) => a.quantity - b.quantity);

            default:
                return sorted;
        }
    };

    const handleRedirect = (id, supplierName) => {
        navigate(`/dashboard/invoicePage/${id}/${supplierName}`);
    };

    const handleClearClick = (itemId) => {
        if (window.confirm("Are you sure you want to update the payment?")) {
            const itemRef = ref(database, `Admin/Transaction/${itemId}`);

            update(itemRef, { paymentType: 'full' })
                .catch((err) => {
                    console.error('Error updating payment:', err);
                    alert('Unable to update payment. Please try again.');
                });
        }
    };

    const filteredData = filterDataByDate(tdata);
    const sortedData = sortData(filteredData);

    const totalTransactions = sortedData.length;
    const totalAmount = sortedData.reduce(
        (total, item) => total + item.price,
        0
    );

    return (
        <div className="reports-container">

            <div className="reports-heading">
                <div>
                    <p className="reports-eyebrow">GOLDCRAFT MANAGEMENT</p>
                    <h1>Transaction Reports</h1>
                    <p className="reports-subtitle">
                        Track and manage your business transactions
                    </p>
                </div>

                <div className="reports-heading-icon">▤</div>
            </div>

            <div className="reports-summary-grid">

                <div className="reports-summary-card">
                    <div className="reports-summary-icon">▤</div>
                    <div>
                        <p>Total Transactions</p>
                        <h2>{totalTransactions}</h2>
                    </div>
                </div>

                <div className="reports-summary-card">
                    <div className="reports-summary-icon">₹</div>
                    <div>
                        <p>Total Transaction Amount</p>
                        <h2>
                            ₹{totalAmount.toLocaleString('en-IN', {
                                maximumFractionDigits: 2
                            })}
                        </h2>
                    </div>
                </div>

            </div>

            <div className="reports-card">

                <div className="reports-section-heading">
                    <div>
                        <h3>Report Filters</h3>
                        <p>Sort and filter your transactions</p>
                    </div>
                </div>

                <div className="filter-controls">

                    <div className="report-filter">
                        <label htmlFor="sortOptions" className="form-label">
                            Sort Transactions
                        </label>

                        <select
                            id="sortOptions"
                            className="form-select"
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value)}
                        >
                            <option value="date">Date (Latest First)</option>
                            <option value="priceHigh">Price (High to Low)</option>
                            <option value="priceLow">Price (Low to High)</option>
                            <option value="quantityHigh">Quantity (High to Low)</option>
                            <option value="quantityLow">Quantity (Low to High)</option>
                        </select>
                    </div>

                    <div className="date-filters">

                        <div className="date-filter">
                            <label htmlFor="startDate" className="form-label">
                                Start Date
                            </label>

                            <input
                                type="date"
                                id="startDate"
                                className="form-control"
                                value={startDate}
                                max={endDate || undefined}
                                onChange={(e) => setStartDate(e.target.value)}
                            />
                        </div>

                        <div className="date-filter">
                            <label htmlFor="endDate" className="form-label">
                                End Date
                            </label>

                            <input
                                type="date"
                                id="endDate"
                                className="form-control"
                                value={endDate}
                                min={startDate || undefined}
                                onChange={(e) => setEndDate(e.target.value)}
                            />
                        </div>

                    </div>

                    <button
                        className="reports-reset-btn"
                        onClick={() => {
                            setStartDate('');
                            setEndDate('');
                            setSortOption('date');
                        }}
                    >
                        Reset Filters
                    </button>

                </div>

                <div className="reports-table-heading">
                    <div>
                        <h3>Transaction History</h3>
                        <p>View all purchase and sales records</p>
                    </div>
                    <span className="reports-count">
                        {totalTransactions} Records
                    </span>
                </div>

                {loading ? (
                    <div className="reports-message">
                        Loading transaction reports...
                    </div>
                ) : error ? (
                    <div className="reports-error">{error}</div>
                ) : (
                    <div className="reports-table-wrapper">

                        <table className="reports-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Transaction ID</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Product Name</th>
                                    <th>Timestamp</th>
                                    <th>Due Payment</th>
                                    <th>Invoice</th>
                                </tr>
                            </thead>

                            <tbody>
                                {sortedData.length > 0 ? (
                                    sortedData.map((item, index) => (
                                        <tr key={item.id}>
                                            <td>{index + 1}</td>

                                            <td className="report-id">
                                                {item.id}
                                            </td>

                                            <td className="report-price">
                                                ₹{item.price.toLocaleString('en-IN')}
                                            </td>

                                            <td>{item.quantity}</td>

                                            <td>{item.productName || '-'}</td>

                                            <td>{item.timestamp || '-'}</td>

                                            <td>
                                                {item.paymentType === 'advance' ? (
                                                    <button
                                                        className="report-clear-btn"
                                                        onClick={() => handleClearClick(item.id)}
                                                    >
                                                        Clear Payment
                                                    </button>
                                                ) : (
                                                    <span className="report-paid">
                                                        Paid
                                                    </span>
                                                )}
                                            </td>

                                            <td>
                                                {item.paymentType === 'full' ? (
                                                    <button
                                                        className="report-invoice-btn"
                                                        onClick={() =>
                                                            handleRedirect(
                                                                item.id,
                                                                item.id.startsWith("SO")
                                                                    ? item.consumerName
                                                                    : item.supplierName
                                                            )
                                                        }
                                                    >
                                                        Download Invoice
                                                    </button>
                                                ) : (
                                                    <span className="report-na">N/A</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8" className="reports-empty">
                                            No transactions found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                    </div>
                )}

                <div className="reports-footer">
                    Showing {totalTransactions} transaction records
                </div>

            </div>
        </div>
    );
}

export default Reports;
