
import React, { useEffect, useState } from 'react';
import './ViewProducts.css';
import { database } from "../../../firebase";
import { ref, onValue } from "firebase/database";

function ViewProduct() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const productsRef = ref(database, "Admin/Products");

        const unsubscribe = onValue(
            productsRef,
            (snapshot) => {
                try {
                    const productsData = snapshot.val();

                    if (productsData && typeof productsData === 'object') {
                        const productList = Object.keys(productsData).map((productId) => ({
                            id: productId,
                            ...productsData[productId]
                        }));

                        setProducts(productList);
                    } else {
                        setProducts([]);
                    }

                    setError('');
                    setLoading(false);
                } catch (err) {
                    console.error("Product data error:", err);
                    setError("Unable to display product details.");
                    setLoading(false);
                }
            },
            (err) => {
                console.error("Firebase error:", err);
                setError("Unable to load products. Please check your database connection.");
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const formatNumber = (value) => {
        const number = Number(value);
        return Number.isFinite(number) ? number : 0;
    };

    return (
        <div className="product-container">

            {/* Welcome Section */}
            <div className="product-welcome">
                <div>
                    <span className="product-label">GOLDCRAFT INVENTORY</span>
                    <h1>Product List</h1>
                    <p>View and manage your available gold products.</p>
                </div>

                <div className="product-main-icon">
                    <i className="fa-solid fa-boxes-stacked"></i>
                </div>
            </div>

            {/* Product Summary */}
            <div className="product-summary">
                <div>
                    <i className="fa-solid fa-cubes-stacked"></i>
                    <span>Total Products</span>
                    <h2>{products.length}</h2>
                </div>
            </div>

            {/* Product Table */}
            <div className="product-table-section">

                <div className="product-table-heading">
                    <h2>Available Products</h2>
                    <span>Product inventory details</span>
                </div>

                <div className="product-table-wrapper">
                    <table className="product-table">

                        <thead>
                            <tr>
                                <th>S/N</th>
                                <th>Product Name</th>
                                <th>Rate</th>
                                <th>Quantity</th>
                                <th>Total Price</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="no-products">
                                        <i className="fa-solid fa-spinner fa-spin"></i>
                                        <p>Loading products...</p>
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="5" className="no-products">
                                        <i className="fa-solid fa-triangle-exclamation"></i>
                                        <p>{error}</p>
                                    </td>
                                </tr>
                            ) : products.length > 0 ? (

                                products.map((product, index) => {
                                    const rate = formatNumber(product.Rate);
                                    const quantity = formatNumber(product.Quantity);
                                    const totalPrice = rate * quantity;

                                    return (
                                        <tr key={product.id}>
                                            <td>{index + 1}</td>

                                            <td className="product-name">
                                                {product.id}
                                            </td>

                                            <td>
                                                ₹ {rate.toFixed(2)}
                                            </td>

                                            <td>
                                                {quantity.toFixed(2)} gm
                                            </td>

                                            <td className="product-price">
                                                ₹ {totalPrice.toFixed(2)}
                                            </td>
                                        </tr>
                                    );
                                })

                            ) : (
                                <tr>
                                    <td colSpan="5" className="no-products">
                                        <i className="fa-solid fa-box-open"></i>
                                        <p>No products available</p>
                                    </td>
                                </tr>
                            )}

                        </tbody>
                    </table>
                </div>
            </div>

            {/* Footer */}
            <div className="product-footer">
                <i className="fa-solid fa-shield-halved"></i>
                Goldcraft Secure Inventory Management
            </div>

        </div>
    );
}

export default ViewProduct;
