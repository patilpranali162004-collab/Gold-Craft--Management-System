
import React, { useState } from "react";
import { database } from "../../../firebase";
import { ref, get, set } from "firebase/database";
import './AddConsumer.css';

function AddConsumer() {
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (submitting) return;

        const form = event.target;
        const formData = new FormData(form);
        const consumerName = formData.get("consumerName").trim();

        setSubmitting(true);

        try {
            const consumerRef = ref(
                database,
                'Admin/Consumer/' + consumerName
            );

            const consumerSnapshot = await get(consumerRef);

            if (consumerSnapshot.exists()) {
                alert('Consumer with this name already exists!');
                return;
            }

            const consumer = {
                Name: consumerName,
                Email: formData.get("email"),
                Phone: formData.get("phone"),
                Address: formData.get("address"),
                City: formData.get("city"),
                State: formData.get("state"),
                Zipcode: formData.get("zipcode")
            };

            await set(consumerRef, consumer);

            alert('Consumer added successfully!');
            form.reset();

        } catch (error) {
            console.error('Error while adding consumer:', error);
            alert('Unable to add consumer. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="consumer-container">
            <div className="consumer-card">

                <div className="consumer-card-header">
                    <div className="consumer-header-icon">♙</div>
                    <div>
                        <p>GOLDCRAFT MANAGEMENT</p>
                        <h2>Add New Consumer</h2>
                        <span>Register a new customer in your business</span>
                    </div>
                </div>

                <div className="consumer-card-body">
                    <form onSubmit={handleSubmit} className="consumer-form">

                        <div className="consumer-form-section">
                            <h3>Personal Information</h3>
                            <p>Enter consumer contact details</p>
                        </div>

                        <div className="consumer-form-group">
                            <label htmlFor="consumerName">Consumer Name *</label>
                            <input
                                type="text"
                                id="consumerName"
                                name="consumerName"
                                placeholder="Enter full name"
                                pattern="^[A-Za-z ]+$"
                                onInput={(e) => {
                                    e.target.value = e.target.value.replace(/[^A-Za-z ]/g, '');
                                }}
                                title="Please enter only letters and spaces."
                                required
                            />
                        </div>

                        <div className="consumer-form-group">
                            <label htmlFor="consumerEmail">Email Address *</label>
                            <input
                                type="email"
                                id="consumerEmail"
                                name="email"
                                placeholder="example@email.com"
                                required
                            />
                        </div>

                        <div className="consumer-form-group">
                            <label htmlFor="consumerPhone">Phone Number *</label>
                            <input
                                type="tel"
                                id="consumerPhone"
                                name="phone"
                                placeholder="Enter 10 digit mobile number"
                                pattern="[0-9]{10}"
                                maxLength="10"
                                title="Please enter exactly 10 digits."
                                required
                            />
                        </div>

                        <div className="consumer-form-group">
                            <label htmlFor="consumerAddress">Address *</label>
                            <textarea
                                id="consumerAddress"
                                name="address"
                                placeholder="Enter complete address"
                                required
                            />
                        </div>

                        <div className="consumer-form-section">
                            <h3>Location Details</h3>
                            <p>Enter consumer location information</p>
                        </div>

                        <div className="consumer-form-row">

                            <div className="consumer-form-group">
                                <label htmlFor="consumerCity">City *</label>
                                <input
                                    type="text"
                                    id="consumerCity"
                                    name="city"
                                    placeholder="Enter city"
                                    required
                                />
                            </div>

                            <div className="consumer-form-group">
                                <label htmlFor="consumerState">State *</label>
                                <select
                                    id="consumerState"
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

                            <div className="consumer-form-group">
                                <label htmlFor="consumerZipcode">Zip Code *</label>
                                <input
                                    type="text"
                                    id="consumerZipcode"
                                    name="zipcode"
                                    placeholder="Postal Code"
                                    required
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="consumer-submit-btn"
                            disabled={submitting}
                        >
                            {submitting ? 'Adding Consumer...' : '＋ Add Consumer'}
                        </button>

                    </form>

                    <p className="consumer-form-note">
                        ✦ Please verify all details before submitting.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AddConsumer;
