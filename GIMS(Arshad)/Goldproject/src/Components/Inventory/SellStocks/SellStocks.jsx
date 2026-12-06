
import React, { useEffect, useState } from 'react';
import { database } from "../../../firebase";
import { ref, set, onValue, update } from "firebase/database";
import './SellStocks.css';

function SellStocks() {
    const [formData, setFormData] = useState({
        consumerName: '',
        productName: '',
        quantity: '',
        price: '',
        rate: '',
        commission: '',
        paymentType: 'full'
    });

    const [products, setProducts] = useState([]);
    const [consumers, setConsumers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Fetch commission rate
    useEffect(() => {
        const commissionRef = ref(database, 'Admin/commissionRate/commission');

        const unsubscribe = onValue(commissionRef, (snapshot) => {
            const data = snapshot.val();

            setFormData(prev => ({
                ...prev,
                commission: data ?? 0
            }));
        });

        return () => unsubscribe();
    }, []);

    // Fetch products
    useEffect(() => {
        const productsRef = ref(database, 'Admin/Products');

        const unsubscribe = onValue(productsRef, (snapshot) => {
            const data = snapshot.val();

            const productArray = data
                ? Object.entries(data).map(([id, product]) => ({
                    ...product,
                    id
                }))
                : [];

            setProducts(productArray);
            setLoading(false);
        }, (error) => {
            console.error('Products error:', error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Fetch consumers
    useEffect(() => {
        const consumerRef = ref(database, 'Admin/Consumer');

        const unsubscribe = onValue(consumerRef, (snapshot) => {
            const data = snapshot.val();

            const consumerArray = data
                ? Object.entries(data).map(([id, consumer]) => ({
                    ...consumer,
                    id
                }))
                : [];

            setConsumers(consumerArray);
        }, (error) => {
            console.error('Consumers error:', error);
        });

        return () => unsubscribe();
    }, []);

    // Calculate total price
    useEffect(() => {
        const quantity = Number(formData.quantity) || 0;
        const rate = Number(formData.rate) || 0;
        const commission = Number(formData.commission) || 0;

        const subtotal = quantity * rate;
        const commissionAmount = subtotal * (commission / 100);
        const total = subtotal + commissionAmount;

        setFormData(prev => ({
            ...prev,
            price: total.toFixed(2)
        }));
    }, [formData.quantity, formData.rate, formData.commission]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Select product and get its rate
    const handleProductChange = (e) => {
        const productId = e.target.value;
        const product = products.find(p => p.id === productId);

        setFormData(prev => ({
            ...prev,
            productName: productId,
            rate: product ? Number(product.Rate) || 0 : '',
            quantity: ''
        }));
    };

    // Sell stock
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (submitting) return;

        const product = products.find(
            p => p.id === formData.productName
        );

        if (!product) {
            alert('Please select a valid product!');
            return;
        }

        const quantityToSell = Number(formData.quantity);
        const availableQuantity = Number(product.Quantity) || 0;

        if (!Number.isFinite(quantityToSell) || quantityToSell <= 0) {
            alert('Please enter a valid quantity!');
            return;
        }

        if (quantityToSell > availableQuantity) {
            alert('Error: Quantity exceeds available stock!');
            return;
        }

        if (!formData.consumerName) {
            alert('Please select a consumer!');
            return;
        }

        const transactionId =
            'SO' + Date.now().toString().slice(-8);

        setSubmitting(true);

        try {
            const productRef = ref(
                database,
                `Admin/Products/${formData.productName}`
            );

            // Update available stock
            await update(productRef, {
                Quantity: availableQuantity - quantityToSell
            });

            // Save sale transaction
            const transactionRef = ref(
                database,
                `Admin/Transaction/${transactionId}`
            );

            await set(transactionRef, {
                ...formData,
                id: transactionId,
                quantity: -quantityToSell,
                timestamp: new Date().toISOString()
            });

            alert('Sale recorded successfully!');

            setFormData(prev => ({
                consumerName: '',
                productName: '',
                quantity: '',
                price: '',
                rate: '',
                commission: prev.commission,
                paymentType: 'full'
            }));

        } catch (error) {
            console.error('Error recording sale:', error);
            alert('Error recording sale: ' + error.message);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="sell-loading">
                Loading Sell Stocks...
            </div>
        );
    }

    return (
        <div className="sell-stocks-container">

            <div className="sell-page-heading">
                <div>
                    <span className="sell-eyebrow">GOLDCRAFT INVENTORY</span>
                    <h1>Sell Stocks</h1>
                    <p>Manage your gold sales and customer transactions.</p>
                </div>
                <div className="sell-heading-icon">₹</div>
            </div>

            <div className="sell-stock-card">

                <div className="sell-card-header">
                    <div>
                        <h2>New Sale Entry</h2>
                        <p>Enter the details to record a gold sale.</p>
                    </div>
                    <span className="sell-card-icon">✦</span>
                </div>

                <form onSubmit={handleSubmit} className="sell-stock-form">

                    <div className="sell-form-group">
                        <label htmlFor="consumerName">Consumer Name</label>
                        <select
                            id="consumerName"
                            name="consumerName"
                            value={formData.consumerName}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="">Select Consumer</option>
                            {consumers.map(consumer => (
                                <option key={consumer.id} value={consumer.id}>
                                    {consumer.Name || consumer.name || consumer.id}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="sell-form-group">
                        <label htmlFor="productName">Select Product</label>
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
                                    {' '}({Number(product.Quantity) || 0} gm available)
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="sell-form-row">

                        <div className="sell-form-group">
                            <label htmlFor="rate">Gold Rate</label>
                            <div className="sell-input-group">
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

                        <div className="sell-form-group">
                            <label htmlFor="commission">Commission</label>
                            <div className="sell-input-group">
                                <input
                                    type="number"
                                    id="commission"
                                    name="commission"
                                    value={formData.commission}
                                    readOnly
                                />
                                <span>%</span>
                            </div>
                        </div>

                    </div>

                    <div className="sell-form-group">
                        <label htmlFor="quantity">Selling Quantity</label>
                        <div className="sell-input-group">
                            <input
                                type="number"
                                id="quantity"
                                name="quantity"
                                step="0.1"
                                min="0.1"
                                max={
                                    formData.productName
                                        ? Number(products.find(
                                            p => p.id === formData.productName
                                        )?.Quantity) || 0
                                        : undefined
                                }
                                placeholder="Enter quantity"
                                value={formData.quantity}
                                onChange={handleInputChange}
                                required
                            />
                            <span>gm</span>
                        </div>
                    </div>

                    <div className="sell-form-group">
                        <label htmlFor="paymentType">Payment Type</label>
                        <select
                            id="paymentType"
                            name="paymentType"
                            value={formData.paymentType}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="full">Full Payment</option>
                            <option value="advance">Advance Payment</option>
                        </select>
                    </div>

                    <div className="sell-total-box">
                        <div>
                            <span>Total Sale Amount</span>
                            <small>Including commission</small>
                        </div>
                        <strong>₹ {formData.price || '0.00'}</strong>
                    </div>

                    <button
                        type="submit"
                        className="sell-submit-btn"
                        disabled={submitting}
                    >
                        {submitting ? 'Processing Sale...' : 'Sell Stock →'}
                    </button>

                </form>

                <p className="sell-form-note">
                    Please verify all details before recording the sale.
                </p>

            </div>
        </div>
    );
}

export default SellStocks;
