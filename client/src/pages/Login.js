
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      console.log("Login button clicked");

      const response = await API.post("/auth/login", {
        email,
        password,
      });

      console.log("Backend response:", response.data);

      if (!response.data.user) {
        setError("User details are missing from backend response.");
        return;
      }

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      console.log("Navigating to Dashboard");

      navigate("/dashboard");

    } catch (err) {
      console.log("Login error:", err.response?.data || err);

      setError(
        err.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="auth-container">
      <h2>Medicine Reminder</h2>
      <h3>Login</h3>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>
        Don't have an account?
        <Link to="/register"> Register</Link>
      </p>
    </div>
  );
}

export default Login;
