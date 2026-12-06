
import React, { useState, useEffect } from "react";
import { database } from "../../../firebase";
import { ref, onValue, update } from "firebase/database";
import "./GoldRated.css";
export default function GoldRates() {
    const [rates, setRates] = useState({
        "18_carat": "",
        "20_carat": "",
        "22_carat": "",
        "24_carat": ""
    });

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const productsRef = ref(database, "Admin/GoldRates");

        const unsubscribe = onValue(
            productsRef,
            (snapshot) => {
                const data = snapshot.val() || {};

                setRates({
                    "18_carat": data["18_carat"]?.Rate ?? "",
                    "20_carat": data["20_carat"]?.Rate ?? "",
                    "22_carat": data["22_carat"]?.Rate ?? "",
                    "24_carat": data["24_carat"]?.Rate ?? ""
                });

                setLoading(false);
            },
            (firebaseError) => {
                console.error("Gold Rates Fetch Error:", firebaseError);
                setError("Unable to load gold rates.");
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setRates((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const carats = ["18_carat", "20_carat", "22_carat", "24_carat"];

        for (const carat of carats) {
            const value = Number(rates[carat]);

            if (
                rates[carat] === "" ||
                !Number.isFinite(value) ||
                value <= 0
            ) {
                setError(`Please enter a valid rate for ${carat.replace("_", " ")}.`);
                return;
            }
        }

        setSubmitting(true);
        setError("");

        try {
            const updates = {};

            carats.forEach((carat) => {
                updates[`Admin/GoldRates/${carat}/Rate`] = Number(rates[carat]);
            });

            await update(ref(database), updates);

            alert("Gold rates updated successfully!");
        } catch (firebaseError) {
            console.error("Gold Rates Update Error:", firebaseError);
            setError("Unable to update gold rates. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="gold-rates-loading">
                Loading Gold Rates...
            </div>
        );
    }

    return (
        <div className="gold-rates-page">

            <div className="gold-rates-heading">
                <div>
                    <h2>Gold Rates</h2>
                    <p>Manage Goldcraft daily gold pricing</p>
                </div>

                <div className="gold-rates-heading-icon">✦</div>
            </div>

            <div className="gold-rates-card">

                <div className="gold-rates-card-header">
                    <div className="gold-rates-icon">Au</div>
                    <div>
                        <h3>Gold Rate Configuration</h3>
                        <p>Update prices for different gold carats</p>
                    </div>
                </div>

                <div className="gold-rates-card-body">

                    {error && (
                        <div className="gold-rates-error">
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

                        <div className="gold-rates-grid">

                            {[
                                { key: "18_carat", label: "18 Carat Gold", purity: "75% Purity" },
                                { key: "20_carat", label: "20 Carat Gold", purity: "83.3% Purity" },
                                { key: "22_carat", label: "22 Carat Gold", purity: "91.6% Purity" },
                                { key: "24_carat", label: "24 Carat Gold", purity: "99.9% Purity" }
                            ].map((item) => (
                                <div className="gold-rate-item" key={item.key}>
                                    <div className="gold-rate-item-heading">
                                        <label htmlFor={item.key}>
                                            {item.label}
                                        </label>
                                        <span>{item.purity}</span>
                                    </div>

                                    <div className="gold-rate-input">
                                        <span>₹</span>
                                        <input
                                            type="number"
                                            id={item.key}
                                            name={item.key}
                                            min="0.01"
                                            step="0.01"
                                            placeholder="Enter rate"
                                            value={rates[item.key]}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <small>Price per gram</small>
                                </div>
                            ))}

                        </div>

                        <button
                            type="submit"
                            className="gold-rates-submit"
                            disabled={submitting}
                        >
                            {submitting ? "Updating..." : "✦ Update Gold Rates"}
                        </button>

                    </form>
                </div>

                <div className="gold-rates-note">
                    <span>ⓘ</span>
                    All gold rates are maintained in Indian Rupees per gram.
                </div>

            </div>
        </div>
    );
}
