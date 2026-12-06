
import React, { useState, useEffect } from "react";
import { database } from "../../../firebase";
import { ref, set, onValue } from "firebase/database";
import "./Commission.css";

export default function AddCommission() {
    const [commission, setCommission] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const commissionRef = ref(database, "Admin/commissionRate/commission");

        const unsubscribe = onValue(
            commissionRef,
            (snapshot) => {
                if (snapshot.exists()) {
                    setCommission(String(snapshot.val()));
                }
                setLoading(false);
            },
            (firebaseError) => {
                console.error("Commission Fetch Error:", firebaseError);
                setError("Unable to load commission rate.");
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const commissionValue = Number(commission);

        if (
            commission === "" ||
            !Number.isFinite(commissionValue) ||
            commissionValue < 0 ||
            commissionValue > 100
        ) {
            setError("Please enter a valid commission rate between 0 and 100.");
            return;
        }

        setSubmitting(true);
        setError("");

        try {
            await set(
                ref(database, "Admin/commissionRate/commission"),
                commissionValue
            );

            alert("Commission rate updated successfully!");
        } catch (firebaseError) {
            console.error("Commission Update Error:", firebaseError);
            setError("Failed to update commission rate. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="commission-settings-loading">
                Loading Commission Settings...
            </div>
        );
    }

    return (
        <div className="commission-settings-page">

            <div className="commission-settings-heading">
                <div>
                    <h2>Commission Settings</h2>
                    <p>Manage your Goldcraft commission configuration</p>
                </div>

                <div className="commission-settings-icon">%</div>
            </div>

            <div className="commission-settings-card">

                <div className="commission-settings-header">
                    <div className="commission-settings-symbol">₹</div>

                    <div>
                        <h3>Commission Rate Configuration</h3>
                        <p>Set your applicable commission percentage</p>
                    </div>
                </div>

                <div className="commission-settings-body">

                    {error && (
                        <div className="commission-settings-error">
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

                        <div className="commission-settings-group">
                            <label htmlFor="commission">
                                Commission Rate
                            </label>

                            <div className="commission-settings-input">
                                <input
                                    type="number"
                                    id="commission"
                                    name="commission"
                                    min="0"
                                    max="100"
                                    step="0.1"
                                    placeholder="Enter commission rate"
                                    value={commission}
                                    onChange={(e) => setCommission(e.target.value)}
                                    required
                                />

                                <span>%</span>
                            </div>

                            <small>
                                Enter commission percentage between 0 and 100.
                            </small>
                        </div>

                        <button
                            type="submit"
                            className="commission-settings-submit"
                            disabled={submitting}
                        >
                            {submitting ? "Updating..." : "✦ Update Commission"}
                        </button>

                    </form>
                </div>

                <div className="commission-settings-note">
                    <span>ⓘ</span>
                    Commission settings are stored in your Firebase database.
                </div>

            </div>
        </div>
    );
}
