
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut
} from "firebase/auth";

import { ref, get } from "firebase/database";
import { auth, database } from "../../firebase";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: localStorage.getItem("rememberEmail") || "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const [rememberMe, setRememberMe] = useState(
    !!localStorage.getItem("rememberEmail")
  );

  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setError("");
    setMessage("");
  };

  // LOGIN FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter email and password.");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Firebase Authentication
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email.trim(),
        formData.password
      );

      const loginUser = userCredential.user;

      alert("Your Login UID is: " + loginUser.uid);

      // Step 2: Check Firebase UID
      console.log("========== GOLDCRAFT LOGIN DEBUG ==========");
      console.log("AUTH UID:", loginUser.uid);
      console.log("AUTH EMAIL:", loginUser.email);
      console.log("DATABASE URL:", database.app.options.databaseURL);

      // Step 3: Get user data
      const userRef = ref(database, `Users/${loginUser.uid}`);
      const snapshot = await get(userRef);

      console.log("DATABASE USER PATH:", userRef.toString());
      console.log("SNAPSHOT EXISTS:", snapshot.exists());

      if (!snapshot.exists()) {
        console.error("USER RECORD NOT FOUND");

        await signOut(auth);
        setError("User profile not found in Firebase Database.");
        return;
      }

      // Step 4: Read database information
      const userData = snapshot.val();

      console.log(
        "FULL DATABASE USER DATA:",
        JSON.stringify(userData, null, 2)
      );

      console.log("ROLE VALUE:", userData?.role);

      // Step 5: Normalize role
      const role = String(userData?.role || "")
        .trim()
        .toLowerCase();

      console.log("FINAL ROLE:", role);
      console.log("============================================");

      // Step 6: Remember Email
      if (rememberMe) {
        localStorage.setItem(
          "rememberEmail",
          formData.email.trim()
        );
      } else {
        localStorage.removeItem("rememberEmail");
      }

      // Step 7: Admin Login - No Curtain
      if (role === "admin") {
        navigate("/dashboard/home");
        return;
      }

      // Step 8: Customer Login - Welcome Curtain
      if (role === "customer") {
        navigate("/customer", {
          state: { showWelcome: true }
        });
        return;
      }

      // Step 9: Invalid Role
      await signOut(auth);

      setError(
        `Invalid user role: "${role || "empty"}". Please check Firebase Database.`
      );

    } catch (firebaseError) {
      console.error("GOLDCRAFT LOGIN ERROR:", firebaseError);

      if (auth.currentUser) {
        try {
          await signOut(auth);
        } catch (signOutError) {
          console.error("SIGN OUT ERROR:", signOutError);
        }
      }

      if (
        firebaseError.code === "auth/invalid-credential" ||
        firebaseError.code === "auth/wrong-password" ||
        firebaseError.code === "auth/user-not-found"
      ) {
        setError("Invalid email or password. Please try again.");

      } else if (firebaseError.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");

      } else if (firebaseError.code === "auth/too-many-requests") {
        setError("Too many attempts. Please try again later.");

      } else if (
        firebaseError.code === "PERMISSION_DENIED" ||
        firebaseError.code === "permission-denied"
      ) {
        setError(
          "Database permission denied. Please check Firebase Rules."
        );

      } else {
        setError(
          firebaseError.message || "Login failed. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  // FORGOT PASSWORD
  const handleForgotPassword = async () => {
    setError("");
    setMessage("");

    if (!formData.email.trim()) {
      setError("Please enter your email address first.");
      return;
    }

    setResetLoading(true);

    try {
      await sendPasswordResetEmail(
        auth,
        formData.email.trim()
      );

      setMessage(
        "Password reset link sent! Please check your email inbox."
      );

    } catch (firebaseError) {
      console.error("PASSWORD RESET ERROR:", firebaseError);

      if (firebaseError.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");

      } else if (firebaseError.code === "auth/user-not-found") {
        setError("No account found with this email address.");

      } else {
        setError(
          firebaseError.message ||
          "Unable to send reset link. Please try again."
        );
      }

    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="goldcraft-login-page">

      <div className="login-decoration login-decoration-one"></div>
      <div className="login-decoration login-decoration-two"></div>

      <div className="goldcraft-login-card">

        <div className="login-brand">
          <div className="login-brand-logo">
            <span>✦</span>
          </div>

          <h1>GOLDCRAFT</h1>
          <p>GOLD MANAGEMENT SYSTEM</p>
        </div>

        <div className="login-divider">
          <span></span>
          <i>✧</i>
          <span></span>
        </div>

        <div className="login-welcome">
          <h2>Welcome Back</h2>
          <p>Login to continue your journey</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="login-input-group">
            <label htmlFor="email">Email Address</label>

            <div className="login-input-box">
              <i className="fa-solid fa-envelope login-input-icon"></i>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="login-input-group">
            <label htmlFor="password">Password</label>

            <div className="login-input-box">
              <i className="fa-solid fa-lock login-input-icon"></i>

              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                <i
                  className={`fa-solid ${
                    showPassword ? "fa-eye-slash" : "fa-eye"
                  }`}
                ></i>
              </button>
            </div>
          </div>

          <div className="login-options">
            <label className="remember-option">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember Me</span>
            </label>

            <button
              type="button"
              className="forgot-password"
              onClick={handleForgotPassword}
              disabled={resetLoading}
            >
              {resetLoading ? "Sending..." : "Forgot Password?"}
            </button>
          </div>

          {error && (
            <div className="login-error">
              <i className="fa-solid fa-circle-exclamation"></i>
              {" "}{error}
            </div>
          )}

          {message && (
            <div className="login-success">
              <i className="fa-solid fa-circle-check"></i>
              {" "}{message}
            </div>
          )}

          <button
            type="submit"
            className="goldcraft-login-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i>
                {" "}Logging In...
              </>
            ) : (
              <>
                Login
                {" "}
                <i className="fa-solid fa-arrow-right"></i>
              </>
            )}
          </button>

        </form>

        <div className="login-register">
          <p>
            Don't have an account?
            <Link to="/">Create Account</Link>
          </p>
        </div>

        <div className="login-footer">
          <p>© 2026 GOLDCRAFT MANAGEMENT SYSTEM</p>
          <span>Where Elegance Meets Excellence</span>
        </div>

      </div>
    </div>
  );
};

export default Login;
