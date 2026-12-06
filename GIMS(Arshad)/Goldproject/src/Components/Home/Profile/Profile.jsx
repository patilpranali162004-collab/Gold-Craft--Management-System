
import React, { useState, useEffect } from 'react';
import { database } from "../../../firebase";
import { ref, set, onValue } from "firebase/database";
import './Profile.css';

export default function CompanyInfo() {
    const [companyDetails, setCompanyDetails] = useState({
        cname: '',
        cemail: '',
        cdescription: '',
        caddress: '',
        cphone: '',
        cwebsite: ''
    });

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const companyRef = ref(database, 'Admin/CompanyDetails');

        const unsubscribe = onValue(
            companyRef,
            (snapshot) => {
                if (snapshot.exists()) {
                    const data = snapshot.val();

                    setCompanyDetails({
                        cname: data.cname || '',
                        cemail: data.cemail || '',
                        cdescription: data.cdescription || '',
                        caddress: data.caddress || '',
                        cphone: data.cphone || '',
                        cwebsite: data.cwebsite || ''
                    });
                }

                setLoading(false);
            },
            (firebaseError) => {
                console.error('Firebase Error:', firebaseError);
                setError('Unable to load company details.');
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setCompanyDetails((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSubmitting(true);
        setError('');

        try {
            await set(
                ref(database, 'Admin/CompanyDetails'),
                companyDetails
            );

            alert('Company details updated successfully!');
        } catch (firebaseError) {
            console.error('Update Error:', firebaseError);
            setError('Unable to update company details. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="company-profile-loading">
                Loading Company Profile...
            </div>
        );
    }

    return (
        <div className="company-profile-page">
            <div className="company-profile-card">

                <div className="company-profile-header">
                    <div className="company-profile-icon">GC</div>

                    <div>
                        <h2>Company Profile</h2>
                        <p>Manage your Goldcraft company information</p>
                    </div>
                </div>

                {error && (
                    <div className="company-profile-error">
                        {error}
                        <button
                            type="button"
                            onClick={() => setError('')}
                        >
                            ×
                        </button>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="company-profile-grid">

                        <div className="company-field">
                            <label>Company Name</label>
                            <input
                                type="text"
                                name="cname"
                                value={companyDetails.cname}
                                onChange={handleChange}
                                placeholder="Enter company name"
                                required
                            />
                        </div>

                        <div className="company-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="cemail"
                                value={companyDetails.cemail}
                                onChange={handleChange}
                                placeholder="Enter company email"
                                required
                            />
                        </div>

                        <div className="company-field company-full-width">
                            <label>Company Description</label>
                            <textarea
                                name="cdescription"
                                value={companyDetails.cdescription}
                                onChange={handleChange}
                                placeholder="Write about your company..."
                                rows="4"
                                required
                            />
                        </div>

                        <div className="company-field company-full-width">
                            <label>Company Address</label>
                            <input
                                type="text"
                                name="caddress"
                                value={companyDetails.caddress}
                                onChange={handleChange}
                                placeholder="Enter company address"
                                required
                            />
                        </div>

                        <div className="company-field">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="cphone"
                                value={companyDetails.cphone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                required
                            />
                        </div>

                        <div className="company-field">
                            <label>Website URL</label>
                            <input
                                type="url"
                                name="cwebsite"
                                value={companyDetails.cwebsite}
                                onChange={handleChange}
                                placeholder="https://example.com"
                                required
                            />
                        </div>

                    </div>

                    <div className="company-profile-footer">
                        <span>
                            Company information is stored in Firebase.
                        </span>

                        <button type="submit" disabled={submitting}>
                            {submitting ? 'Updating...' : '✦ Update Profile'}
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}
