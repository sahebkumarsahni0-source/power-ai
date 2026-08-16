import { useState } from "react";
import { Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

import "./Login.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password,
      );

      console.log("Login successful:", userCredential.user);

      alert("Login successful! 🎉");
    } catch (error) {
      console.error("Login Error:", error);

      if (error.code === "auth/invalid-credential") {
        alert("Email या password गलत है।");
      } else {
        alert("Login failed: " + error.message);
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <img src="/png.jpg" alt="Power AI" />
        </div>

        <h1>Welcome Back</h1>
        <p className="login-subtitle">Login to continue to Power AI</p>

        <form>
          <div className="input-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" required />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" required />
          </div>

          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>

            <button type="button" className="forgot-password">
              Forgot Password?
            </button>
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
        </form>

        <div className="register-link">
          <span>Don't have an account?</span>
          <Link to="/register" className="register-link-button">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
