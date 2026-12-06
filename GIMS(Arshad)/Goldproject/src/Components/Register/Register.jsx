
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { ref, set } from "firebase/database";
import { auth, database } from "../../firebase";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value
    }));

    setError("");
  };

  const getPasswordStrength = () => {
    const password = formData.password;
    if (!password) return 0;

    let score = 0;
    if (password.length >= 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  };

  const strength = getPasswordStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.username.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (formData.phone.length !== 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      // Create Customer Account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email.trim(),
        formData.password
      );

      const user = userCredential.user;

      // Save Customer Details in Realtime Database
      await set(ref(database, `Users/${user.uid}`), {
        username: formData.username.trim(),
        phone: formData.phone,
        email: formData.email.trim(),
        role: "customer",
        createdAt: Date.now()
      });

      localStorage.setItem("username", formData.username.trim());
      localStorage.setItem("phone", formData.phone);
      localStorage.setItem("email", formData.email.trim());

      alert("Registration Successful! Please Login.");

      navigate("/login");

    } catch (firebaseError) {
      console.error("Registration Error:", firebaseError);

      if (firebaseError.code === "auth/email-already-in-use") {
        setError("This email is already registered.");
      } else if (firebaseError.code === "auth/weak-password") {
        setError("Please choose a stronger password.");
      } else if (firebaseError.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else if (
        firebaseError.code === "PERMISSION_DENIED" ||
        firebaseError.code === "permission-denied"
      ) {
        setError("Database permission denied. Please check Firebase Rules.");
      } else {
        setError(firebaseError.message || "Registration failed. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="goldcraft-register-page">

      <div className="register-decoration register-decoration-one"></div>
      <div className="register-decoration register-decoration-two"></div>

      <div className="goldcraft-register-card">

        <div className="register-brand">
          <div className="register-brand-logo">
            <span>G</span>
          </div>

          <h1>GOLDCRAFT</h1>
          <p>PREMIUM GOLD MANAGEMENT</p>
        </div>

        <div className="register-divider">
          <span></span>
          <i>✦</i>
          <span></span>
        </div>

        <div className="register-welcome">
          <h2>Create Your Account</h2>
          <p>Join Goldcraft and explore our gold collection</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="register-input-group">
            <label>Full Name</label>
            <div className="register-input-box">
              <span>♙</span>
              <input
                type="text"
                name="username"
                placeholder="Enter your full name"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="register-input-group">
            <label>Phone Number</label>
            <div className="register-input-box">
              <span>☎</span>
              <input
                type="tel"
                name="phone"
                placeholder="Enter 10 digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                maxLength="10"
                pattern="[0-9]{10}"
                required
              />
            </div>
          </div>

          <div className="register-input-group">
            <label>Email Address</label>
            <div className="register-input-box">
              <span>✉</span>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="register-input-group">
            <label>Password</label>
            <div className="register-input-box">
              <span>🔒</span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <div className="password-strength">
              <div className="strength-bars">
                {[1, 2, 3, 4].map((level) => (
                  <span
                    key={level}
                    className={
                      strength >= level
                        ? `strength-active strength-${strength}`
                        : ""
                    }
                  ></span>
                ))}
              </div>

              <small>
                {!formData.password
                  ? "Password strength"
                  : strength <= 1
                  ? "Weak password"
                  : strength <= 3
                  ? "Medium password"
                  : "Strong password"}
              </small>
            </div>
          </div>

          <div className="register-input-group">
            <label>Confirm Password</label>
            <div className="register-input-box">
              <span>🔐</span>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && <div className="register-error">{error}</div>}

          <button
            type="submit"
            className="goldcraft-register-btn"
            disabled={loading}
          >
            {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            {!loading && <span> →</span>}
          </button>

        </form>

        <div className="register-login">
          <p>
            Already have an account?
            <Link to="/login"> Login Here</Link>
          </p>
        </div>

        <div className="register-footer">
          <span>✦</span> GOLDCRAFT MANAGEMENT SYSTEM
        </div>

      </div>
    </div>
  );
};

export default Register;
