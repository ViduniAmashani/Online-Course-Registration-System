import React, { useState } from "react";
import { FaLock } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";  // ✅ Import Link
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (email.trim() === "" || password.trim() === "") {
      alert("Please enter both email and password.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login successful!");
        localStorage.setItem("userEmail", email);
        navigate("/home");
      } else {
        alert(data.message || "Invalid email or password.");
      }
    } catch (error) {
      console.error("Error during login:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <img
          src="figma home 2.jpg"
          alt="Login visual"
        />
      </div>

      <div className="login-right">
        <h2>Login</h2>
        <p>Enter your credentials to access your account.</p>

        <input
          type="email"
          placeholder="Email"
          className="input-field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="input-field"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>Login</button>

        {/* ✅ Admin Login Link using <Link> */}
        <p style={{ marginTop: "10px" }}>
          <Link
            to="/adminlogin"
            style={{ color: "#007bff", textDecoration: "none" }}
          >
            Login as Admin
          </Link>
        </p>

        <p className="login-description">
          “Start your learning journey with just a click. Access expert-led courses, gain
          valuable skills, and take the next step toward your goals—all from the comfort
          of your home.”
        </p>
      </div>
    </div>
  );
};

export default Login;
