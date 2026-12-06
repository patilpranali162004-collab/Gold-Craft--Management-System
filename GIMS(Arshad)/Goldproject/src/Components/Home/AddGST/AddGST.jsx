
import React, { useState, useEffect } from "react";
import { database } from "../../../firebase";
import { ref, set, onValue } from "firebase/database";
import "./AddGST.css";

export default function AddGstTax() {
    const [tax, setTax] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const taxRef = ref(database, "Admin/gstTax/tax");

        const unsubscribe = onValue(
            taxRef,
            (snapshot) => {
                if (snapshot.exists()) {
                    setTax(String(snapshot.val()));
                }
                setLoading(false);
            },
            (firebaseError) => {
                console.error("GST Fetch Error:", firebaseError);
                setError("Unable to load GST tax rate.");
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const taxValue = Number(tax);

        if (tax === "" || !Number.isFinite(taxValue) || taxValue < 0 || taxValue > 100) {
            setError("Please enter a valid GST rate between 0 and 100.");
            return;
        }

        setSubmitting(true);
        setError("");

        try {
            await set(ref(database, "Admin/gstTax/tax"), taxValue);
            alert("GST Tax updated successfully!");
        } catch (firebaseError) {
            console.error("GST Update Error:", firebaseError);
            setError("Failed to update GST Tax. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="gst-settings-loading">
                Loading GST Settings...
            </div>
        );
    }

    return (
        <div className="gst-settings-page">

            <div className="gst-settings-heading">
                <div>
                    <h2>GST Settings</h2>
                    <p>Manage your Goldcraft tax configuration</p>
                </div>
                <div className="gst-settings-icon">%</div>
            </div>

            <div className="gst-settings-card">

                <div className="gst-settings-card-header">
                    <div className="gst-settings-symbol">₹</div>
                    <div>
                        <h3>GST Tax Configuration</h3>
                        <p>Set your applicable GST percentage</p>
                    </div>
                </div>

                <div className="gst-settings-card-body">

                    {error && (
                        <div className="gst-settings-error">
                            {error}
                            <button
                                type="button"
                                onClick={() => setError("")}
                            >
                                ×
                            </button>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="gst-settings-form-group">
                            <label htmlFor="tax">GST Tax Rate</label>

                            <div className="gst-settings-input-group">
                                <input
                                    type="number"
                                    id="tax"
                                    name="tax"
                                    min="0"
                                    max="100"
                                    step="0.1"
                                    placeholder="Enter GST rate"
                                    value={tax}
                                    onChange={(e) => setTax(e.target.value)}
                                    required
                                />
                                <span>%</span>
                            </div>

                            <small>
                                Enter GST percentage between 0 and 100.
                            </small>
                        </div>

                        <button
                            type="submit"
                            className="gst-settings-submit"
                            disabled={submitting}
                        >
                            {submitting ? "Updating..." : "✦ Update GST Rate"}
                        </button>

                    </form>

                </div>

                <div className="gst-settings-note">
                    <span>ⓘ</span>
                    GST settings are stored in your Firebase database.
                </div>

            </div>
        </div>
    );
}
