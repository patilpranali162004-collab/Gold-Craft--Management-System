
import React, { useState } from "react";
import { database } from "../../../firebase";
import { ref, get, set } from "firebase/database";
import './AddSupplier.css';

function AddSupplier() {
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (submitting) return;

        const form = event.target;
        const formData = new FormData(form);
        const supplierName = formData.get("supplierName").trim();

        setSubmitting(true);

        try {
            const supplierRef = ref(
                database,
                'Admin/Supplier/' + supplierName
            );

            const supplierSnapshot = await get(supplierRef);

            if (supplierSnapshot.exists()) {
                alert('Supplier with this name already exists!');
                return;
            }

            const supplier = {
                Name: supplierName,
                Email: formData.get("email"),
                Phone: formData.get("phone"),
                Address: formData.get("address"),
                City: formData.get("city"),
                State: formData.get("state"),
                Zipcode: formData.get("zipcode")
            };

            await set(supplierRef, supplier);

            alert('Supplier added successfully!');
            form.reset();

        } catch (error) {
            console.error('Error while adding supplier:', error);
            alert('Unable to add supplier. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="supplier-container">
            <div className="supplier-card">

                <div className="supplier-card-header">
                    <div className="supplier-header-icon">♧</div>
                    <div>
                        <p>GOLDCRAFT MANAGEMENT</p>
                        <h2>Add New Supplier</h2>
                        <span>Register a new supplier in your business</span>
                    </div>
                </div>

                <div className="supplier-card-body">
                    <form onSubmit={handleSubmit} className="supplier-form">

                        <div className="supplier-form-section">
                            <h3>Supplier Information</h3>
                            <p>Enter supplier contact details</p>
                        </div>

                        <div className="supplier-form-group">
                            <label htmlFor="supplierName">Supplier Name *</label>
                            <input
                                type="text"
                                id="supplierName"
                                name="supplierName"
                                placeholder="Enter full name"
                                pattern="^[A-Za-z ]+$"
                                onInput={(e) => {
                                    e.target.value = e.target.value.replace(/[^A-Za-z ]/g, '');
                                }}
                                title="Please enter only letters and spaces."
                                required
                            />
                        </div>

                        <div className="supplier-form-group">
                            <label htmlFor="supplierEmail">Email Address *</label>
                            <input
                                type="email"
                                id="supplierEmail"
                                name="email"
                                placeholder="example@email.com"
                                required
                            />
                        </div>

                        <div className="supplier-form-group">
                            <label htmlFor="supplierPhone">Phone Number *</label>
                            <input
                                type="tel"
                                id="supplierPhone"
                                name="phone"
                                placeholder="Enter 10 digit mobile number"
                                pattern="[0-9]{10}"
                                maxLength="10"
                                title="Please enter exactly 10 digits."
                                required
                            />
                        </div>

                        <div className="supplier-form-group">
                            <label htmlFor="supplierAddress">Address *</label>
                            <textarea
                                id="supplierAddress"
                                name="address"
                                placeholder="Enter complete address"
                                required
                            />
                        </div>

                        <div className="supplier-form-section">
                            <h3>Location Details</h3>
                            <p>Enter supplier location information</p>
                        </div>

                        <div className="supplier-form-row">

                            <div className="supplier-form-group">
                                <label htmlFor="supplierCity">City *</label>
                                <input
                                    type="text"
                                    id="supplierCity"
                                    name="city"
                                    placeholder="Enter city"
                                    required
                                />
                            </div>

                            <div className="supplier-form-group">
                                <label htmlFor="supplierState">State *</label>
                                <select
                                    id="supplierState"
                                    name="state"
                                    defaultValue=""
                                    required
                                >
                                    <option value="" disabled>Select State</option>
                                    <option value="Karnataka">Karnataka</option>
                                    <option value="Maharashtra">Maharashtra</option>
                                    <option value="Goa">Goa</option>
                                    <option value="Kerala">Kerala</option>
                                </select>
                            </div>

                            <div className="supplier-form-group">
                                <label htmlFor="supplierZipcode">Zip Code *</label>
                                <input
                                    type="text"
                                    id="supplierZipcode"
                                    name="zipcode"
                                    placeholder="Postal Code"
                                    required
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="supplier-submit-btn"
                            disabled={submitting}
                        >
                            {submitting ? 'Adding Supplier...' : '＋ Add Supplier'}
                        </button>

                    </form>

                    <p className="supplier-form-note">
                        ✦ Please verify all details before submitting.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AddSupplier;
