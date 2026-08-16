import { useState } from "react";
import { Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

import "./Register.css";
function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    if (formData.password !== formData.confirmPassword) {
      alert("Password और Confirm Password match नहीं कर रहे हैं।");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password कम से कम 6 characters का होना चाहिए।");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password,
      );

      console.log("User created:", userCredential.user);

      alert("Account successfully create हो गया! 🎉");
    } catch (error) {
      console.error("Registration Error:", error);

      if (error.code === "auth/email-already-in-use") {
        alert("यह email पहले से registered है।");
      } else if (error.code === "auth/invalid-email") {
        alert("Email सही नहीं है।");
      } else if (error.code === "auth/weak-password") {
        alert("Password बहुत weak है।");
      } else {
        alert("Registration failed: " + error.message);
      }
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-logo">
          <img src="/png.jpg" alt="Power AI" />
        </div>

        <h1>Create Account</h1>

        <p className="register-subtitle">Create your Power AI account</p>

        <form>
          <div className="input-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" required />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" required />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="Create a password" required />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              required
            />
          </div>

          <button type="submit" className="register-button">
            Create Account
          </button>
        </form>

        <div className="login-link">
          <span>Already have an account?</span>
          <Link to="/login" className="login-button-link">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
