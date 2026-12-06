
import React, { useEffect, useState } from 'react';
import { database } from "../../../firebase";
import { ref, onValue, update } from "firebase/database";
import './AddStocks.css';

function AddStocks() {
    const [formData, setFormData] = useState({
        supplierName: '',
        productName: '',
        quantity: '',
        price: '',
        rate: '',
        tax: ''
    });

    const [products, setProducts] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Fetch GST Tax
    useEffect(() => {
        const taxRef = ref(database, 'Admin/gstTax/tax');

        const unsubscribe = onValue(taxRef, (snapshot) => {
            const taxValue = snapshot.val();

            setFormData(prev => ({
                ...prev,
                tax: taxValue ?? ''
            }));
        }, (error) => {
            console.error('Error fetching tax:', error);
        });

        return () => unsubscribe();
    }, []);

    // Fetch Products
    useEffect(() => {
        const productsRef = ref(database, "Admin/Products");

        const unsubscribe = onValue(productsRef, (snapshot) => {
            const data = snapshot.val();

            if (data) {
                const productList = Object.keys(data).map(id => ({
                    id,
                    ...data[id]
                }));

                setProducts(productList);
            } else {
                setProducts([]);
            }

            setLoading(false);
        }, (error) => {
            console.error('Error fetching products:', error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Fetch Suppliers
    useEffect(() => {
        const supplierRef = ref(database, "Admin/Supplier");

        const unsubscribe = onValue(supplierRef, (snapshot) => {
            const data = snapshot.val();

            if (data) {
                const supplierList = Object.keys(data).map(id => ({
                    id,
                    ...data[id]
                }));

                setSuppliers(supplierList);
            } else {
                setSuppliers([]);
            }
        }, (error) => {
            console.error('Error fetching suppliers:', error);
        });

        return () => unsubscribe();
    }, []);

    // Calculate Price
    useEffect(() => {
        const quantity = Number(formData.quantity);
        const rate = Number(formData.rate);
        const tax = Number(formData.tax);

        if (
            formData.quantity === '' ||
            formData.rate === '' ||
            !Number.isFinite(quantity) ||
            !Number.isFinite(rate) ||
            !Number.isFinite(tax)
        ) {
            setFormData(prev => ({ ...prev, price: '' }));
            return;
        }

        const basePrice = quantity * rate;
        const totalTax = (basePrice * tax) / 100;
        const finalPrice = basePrice + totalTax;

        setFormData(prev => ({
            ...prev,
            price: Number.isFinite(finalPrice) ? finalPrice.toFixed(2) : ''
        }));
    }, [formData.quantity, formData.rate, formData.tax]);

    // Generate Transaction ID
    const generateUniqueId = () => {
        const digits = '0123456789';
        let id = 'SI';

        for (let i = 0; i < 6; i++) {
            id += digits[Math.floor(Math.random() * digits.length)];
        }

        return id;
    };

    // Handle Input
    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle Product Selection
    const handleProductChange = (e) => {
        const selectedProductId = e.target.value;

        const selectedProduct = products.find(
            product => product.id === selectedProductId
        );

        if (selectedProduct) {
            setFormData(prev => ({
                ...prev,
                productName: selectedProductId,
                rate: String(selectedProduct.Rate ?? '')
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                productName: '',
                rate: ''
            }));
        }
    };

    // Submit Stock
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (submitting) return;

        const quantity = Number(formData.quantity);
        const rate = Number(formData.rate);
        const tax = Number(formData.tax);
        const price = Number(formData.price);

        if (
            !formData.supplierName ||
            !formData.productName ||
            !Number.isFinite(quantity) ||
            quantity <= 0 ||
            !Number.isFinite(rate) ||
            !Number.isFinite(tax) ||
            !Number.isFinite(price)
        ) {
            alert('Please enter valid stock details.');
            return;
        }

        const existingProduct = products.find(
            product => product.id === formData.productName
        );

        if (!existingProduct) {
            alert('Selected product was not found.');
            return;
        }

        const currentQuantity = Number(existingProduct.Quantity ?? 0);

        if (!Number.isFinite(currentQuantity)) {
            alert('Existing product quantity is invalid.');
            return;
        }

        const newQuantity = currentQuantity + quantity;

        // Generate ID only once
        const transactionId = generateUniqueId();

        const updates = {
            [`Admin/Products/${formData.productName}/Quantity`]: newQuantity,

            [`Admin/Transaction/${transactionId}`]: {
                id: transactionId,
                supplierName: formData.supplierName,
                productName: formData.productName,
                rate: rate,
                price: price,
                quantity: quantity,
                tax: tax,
                paymentType: "full",
                timestamp: new Date().toISOString()
            }
        };

        setSubmitting(true);

        try {
            await update(ref(database), updates);

            alert('Stock added successfully!');

            setFormData(prev => ({
                supplierName: '',
                productName: '',
                quantity: '',
                price: '',
                rate: '',
                tax: prev.tax
            }));

        } catch (error) {
            console.error('Error adding stock:', error);
            alert('Error adding stock. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="add-stock-container">

            {/* Welcome Section */}
            <div className="stock-welcome">
                <div>
                    <span className="stock-label">GOLDCRAFT INVENTORY</span>
                    <h1>Add New Stock</h1>
                    <p>Update your gold inventory with new stock entries.</p>
                </div>

                <div className="stock-main-icon">
                    <i className="fa-solid fa-boxes-stacked"></i>
                </div>
            </div>

            {/* Stock Form */}
            <div className="stock-card">

                <div className="stock-card-header">
                    <div className="stock-header-icon">
                        <i className="fa-solid fa-circle-plus"></i>
                    </div>

                    <div>
                        <h2>Stock Entry Details</h2>
                        <p>Enter the details below to add stock.</p>
                    </div>
                </div>

                <div className="stock-card-body">

                    <form onSubmit={handleSubmit} className="stock-form">

                        {/* Supplier */}
                        <div className="stock-form-group">
                            <label htmlFor="supplierName">
                                <i className="fa-solid fa-truck-field"></i>
                                Supplier
                            </label>

                            <select
                                id="supplierName"
                                name="supplierName"
                                value={formData.supplierName}
                                onChange={handleInputChange}
                                required
                            >
                                <option value="">Select Supplier</option>

                                {suppliers.map(supplier => (
                                    <option key={supplier.id} value={supplier.id}>
                                        {supplier.Name || supplier.id}
                                    </option>
                                ))}
                            </select>

                            {!loading && suppliers.length === 0 && (
                                <small>No suppliers found in database.</small>
                            )}
                        </div>

                        {/* Product */}
                        <div className="stock-form-group">
                            <label htmlFor="productName">
                                <i className="fa-solid fa-gem"></i>
                                Product
                            </label>

                            <select
                                id="productName"
                                name="productName"
                                value={formData.productName}
                                onChange={handleProductChange}
                                required
                            >
                                <option value="">Select Product</option>

                                {products.map(product => (
                                    <option key={product.id} value={product.id}>
                                        {product.Name || product.name || product.id}
                                    </option>
                                ))}
                            </select>

                            {!loading && products.length === 0 && (
                                <small>No products found in database.</small>
                            )}
                        </div>

                        {/* Rate and Tax */}
                        <div className="stock-form-row">

                            <div className="stock-form-group">
                                <label htmlFor="rate">
                                    <i className="fa-solid fa-indian-rupee-sign"></i>
                                    Rate
                                </label>

                                <div className="stock-input-group">
                                    <input
                                        type="number"
                                        id="rate"
                                        name="rate"
                                        value={formData.rate}
                                        readOnly
                                    />
                                    <span>₹/gm</span>
                                </div>
                            </div>

                            <div className="stock-form-group">
                                <label htmlFor="tax">
                                    <i className="fa-solid fa-percent"></i>
                                    GST Tax
                                </label>

                                <div className="stock-input-group">
                                    <input
                                        type="number"
                                        id="tax"
                                        name="tax"
                                        value={formData.tax}
                                        readOnly
                                    />
                                    <span>%</span>
                                </div>
                            </div>

                        </div>

                        {/* Quantity */}
                        <div className="stock-form-group">
                            <label htmlFor="quantity">
                                <i className="fa-solid fa-weight-scale"></i>
                                Quantity
                            </label>

                            <div className="stock-input-group">
                                <input
                                    type="number"
                                    id="quantity"
                                    name="quantity"
                                    min="0.01"
                                    step="0.01"
                                    placeholder="Enter quantity"
                                    value={formData.quantity}
                                    onChange={handleInputChange}
                                    required
                                />
                                <span>gm</span>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="stock-form-group">
                            <label htmlFor="price">
                                <i className="fa-solid fa-wallet"></i>
                                Total Price (Including GST)
                            </label>

                            <div className="stock-input-group">
                                <input
                                    type="text"
                                    id="price"
                                    name="price"
                                    value={formData.price}
                                    placeholder="Automatically calculated"
                                    readOnly
                                />
                                <span>₹</span>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="submit-btn-add"
                            disabled={submitting || loading}
                        >
                            {submitting ? 'Adding Stock...' : 'Add Stock'}
                            <i className="fa-solid fa-arrow-right"></i>
                        </button>

                    </form>

                    <p className="stock-form-note">
                        <i className="fa-solid fa-circle-info"></i>
                        Please verify all stock details before submitting.
                    </p>

                </div>
            </div>

            <div className="stock-footer">
                <i className="fa-solid fa-shield-halved"></i>
                Goldcraft Secure Inventory Management
            </div>

        </div>
    );
}

export default AddStocks;
